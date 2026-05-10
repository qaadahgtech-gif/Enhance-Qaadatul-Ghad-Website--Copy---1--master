# Payment Gateway Integration Guide

This document explains how to integrate Paystack and Stripe payment gateways for multi-currency donations once Supabase is connected.

## Overview

The donation system supports multiple currencies with appropriate payment gateways:
- **NGN (Nigerian Naira)**: Paystack
- **USD, EUR, GBP**: Stripe

## Prerequisites

1. **Supabase Connection**: Connect your Supabase project through the Make settings
2. **Payment Gateway Accounts**:
   - [Paystack Account](https://paystack.com) for NGN transactions
   - [Stripe Account](https://stripe.com) for international currencies

## Supabase Setup

### 1. Database Schema

Create the following tables in your Supabase database:

```sql
-- Donations table
CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donor_name TEXT NOT NULL,
  donor_email TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  currency TEXT NOT NULL CHECK (currency IN ('USD', 'NGN', 'EUR', 'GBP')),
  payment_gateway TEXT NOT NULL CHECK (payment_gateway IN ('stripe', 'paystack')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  payment_reference TEXT UNIQUE,
  is_monthly BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payment webhooks log
CREATE TABLE payment_webhooks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donation_id UUID REFERENCES donations(id),
  gateway TEXT NOT NULL,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  processed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_donations_email ON donations(donor_email);
CREATE INDEX idx_donations_status ON donations(payment_status);
CREATE INDEX idx_donations_reference ON donations(payment_reference);
```

### 2. Environment Variables (Secrets)

Use the `create_supabase_secret` MCP tool to securely store your API keys:

```typescript
// Paystack keys
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxx
PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx

// Stripe keys
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
```

### 3. Edge Functions

Create Supabase Edge Functions for payment processing:

#### a. Initialize Payment Function

`supabase/functions/initialize-payment/index.ts`:

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

serve(async (req) => {
  const { amount, currency, donorName, donorEmail, isMonthly } = await req.json();
  
  const supabase = createClient(supabaseUrl, supabaseKey);
  const gateway = currency === 'NGN' ? 'paystack' : 'stripe';
  
  try {
    // Create donation record
    const { data: donation, error: dbError } = await supabase
      .from('donations')
      .insert({
        donor_name: donorName,
        donor_email: donorEmail,
        amount,
        currency,
        payment_gateway: gateway,
        is_monthly: isMonthly,
        payment_status: 'pending'
      })
      .select()
      .single();
    
    if (dbError) throw dbError;
    
    if (gateway === 'paystack') {
      // Initialize Paystack payment
      const paystackKey = Deno.env.get('PAYSTACK_SECRET_KEY')!;
      
      const response = await fetch('https://api.paystack.co/transaction/initialize', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${paystackKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: donorEmail,
          amount: amount * 100, // Convert to kobo
          currency,
          reference: donation.id,
          callback_url: `${req.headers.get('origin')}/donation/callback`
        })
      });
      
      const data = await response.json();
      
      return new Response(JSON.stringify({
        success: true,
        gateway: 'paystack',
        authorizationUrl: data.data.authorization_url,
        reference: data.data.reference
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
      
    } else {
      // Initialize Stripe payment
      const stripeKey = Deno.env.get('STRIPE_SECRET_KEY')!;
      
      const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${stripeKey}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          'payment_method_types[]': 'card',
          'line_items[0][price_data][currency]': currency.toLowerCase(),
          'line_items[0][price_data][product_data][name]': 'Donation to Qaadatul-Ghad',
          'line_items[0][price_data][unit_amount]': (amount * 100).toString(),
          'line_items[0][quantity]': '1',
          'mode': isMonthly ? 'subscription' : 'payment',
          'success_url': `${req.headers.get('origin')}/donation/success?session_id={CHECKOUT_SESSION_ID}`,
          'cancel_url': `${req.headers.get('origin')}/donation/cancel`,
          'client_reference_id': donation.id
        })
      });
      
      const data = await response.json();
      
      return new Response(JSON.stringify({
        success: true,
        gateway: 'stripe',
        sessionId: data.id,
        checkoutUrl: data.url
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: error.message
    }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }
});
```

#### b. Webhook Handler Function

`supabase/functions/payment-webhook/index.ts`:

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { createHmac } from 'https://deno.land/std@0.168.0/node/crypto.ts';

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );
  
  const body = await req.text();
  const signature = req.headers.get('x-paystack-signature') || 
                   req.headers.get('stripe-signature');
  
  // Determine gateway
  const isPaystack = req.headers.has('x-paystack-signature');
  
  try {
    let event;
    
    if (isPaystack) {
      // Verify Paystack signature
      const hash = createHmac('sha512', Deno.env.get('PAYSTACK_SECRET_KEY')!)
        .update(body)
        .digest('hex');
      
      if (hash !== signature) {
        throw new Error('Invalid signature');
      }
      
      event = JSON.parse(body);
      
      // Handle Paystack events
      if (event.event === 'charge.success') {
        await supabase
          .from('donations')
          .update({
            payment_status: 'completed',
            payment_reference: event.data.reference,
            updated_at: new Date().toISOString()
          })
          .eq('id', event.data.reference);
      }
      
    } else {
      // Verify Stripe signature
      // (Stripe verification logic here)
      event = JSON.parse(body);
      
      if (event.type === 'checkout.session.completed') {
        await supabase
          .from('donations')
          .update({
            payment_status: 'completed',
            payment_reference: event.data.object.id,
            updated_at: new Date().toISOString()
          })
          .eq('id', event.data.object.client_reference_id);
      }
    }
    
    // Log webhook
    await supabase
      .from('payment_webhooks')
      .insert({
        gateway: isPaystack ? 'paystack' : 'stripe',
        event_type: event.event || event.type,
        payload: event,
        processed: true
      });
    
    return new Response('OK', { status: 200 });
    
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response('Error', { status: 400 });
  }
});
```

## Frontend Integration

Update the `DonationPayment.tsx` component to call the Supabase edge functions:

```typescript
const initiatePaystackPayment = async () => {
  const response = await fetch('/supabase/functions/initialize-payment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount: parseFloat(amount),
      currency,
      donorName,
      donorEmail,
      isMonthly
    })
  });
  
  const data = await response.json();
  
  if (data.success) {
    window.location.href = data.authorizationUrl;
  } else {
    throw new Error(data.error);
  }
};

const initiateStripePayment = async () => {
  const response = await fetch('/supabase/functions/initialize-payment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount: parseFloat(amount),
      currency,
      donorName,
      donorEmail,
      isMonthly
    })
  });
  
  const data = await response.json();
  
  if (data.success) {
    window.location.href = data.checkoutUrl;
  } else {
    throw new Error(data.error);
  }
};
```

## Webhook URLs

Configure these webhook URLs in your payment gateway dashboards:

- **Paystack**: `https://your-supabase-project.functions.supabase.co/payment-webhook`
- **Stripe**: `https://your-supabase-project.functions.supabase.co/payment-webhook`

## Testing

### Test Cards

**Paystack (NGN)**:
- Success: `4084084084084081`
- CVV: `408`
- Expiry: Any future date

**Stripe (USD/EUR/GBP)**:
- Success: `4242424242424242`
- CVV: Any 3 digits
- Expiry: Any future date

## Security Checklist

- [ ] API keys stored in Supabase secrets
- [ ] Webhook signatures verified
- [ ] Amount validation on backend
- [ ] Rate limiting implemented
- [ ] CORS properly configured
- [ ] Database RLS policies enabled
- [ ] Error logging in place

## Admin Dashboard

Query donations from Supabase:

```sql
-- Recent donations
SELECT * FROM donations 
ORDER BY created_at DESC 
LIMIT 50;

-- Total donations by currency
SELECT currency, SUM(amount) as total
FROM donations
WHERE payment_status = 'completed'
GROUP BY currency;

-- Monthly recurring donations
SELECT * FROM donations
WHERE is_monthly = true
AND payment_status = 'completed';
```

## Support

For issues:
- Paystack: https://paystack.com/docs
- Stripe: https://stripe.com/docs
- Supabase: https://supabase.com/docs
