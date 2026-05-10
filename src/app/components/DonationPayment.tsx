import { useState } from 'react';
import { Button } from './ui/button';
import { ShieldCheck, CreditCard, Building2 } from 'lucide-react';

interface DonationPaymentProps {
  amount: string;
  currency: string;
  donorName: string;
  donorEmail: string;
  isMonthly: boolean;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export function DonationPayment({
  amount,
  currency,
  donorName,
  donorEmail,
  isMonthly,
  onSuccess,
  onError
}: DonationPaymentProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const gatewayInfo = currency === 'NGN'
    ? {
        name: 'Paystack',
        description: 'Secure payments for Nigerian transactions',
        icon: <Building2 className="w-5 h-5" />,
        color: 'bg-blue-600 hover:bg-blue-700'
      }
    : {
        name: 'Stripe',
        description: 'Secure international payment processing',
        icon: <CreditCard className="w-5 h-5" />,
        color: 'bg-green-600 hover:bg-indigo-700'
      };

  const handlePayment = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      onError?.('Please enter a valid donation amount');
      return;
    }

    if (!donorName || !donorEmail) {
      onError?.('Please provide your name and email');
      return;
    }

    setIsProcessing(true);

    try {
      // This will be implemented once Supabase is connected
      // For now, show what the payment flow will look like

      if (currency === 'NGN') {
        // Paystack Integration
        await initiatePaystackPayment();
      } else {
        // Stripe Integration
        await initiateStripePayment();
      }
    } catch (error) {
      console.error('Payment error:', error);
      onError?.(error instanceof Error ? error.message : 'Payment failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const initiatePaystackPayment = async () => {
    // Paystack payment initialization
    // This will be implemented with Supabase backend
    console.log('Initiating Paystack payment:', {
      amount: parseFloat(amount) * 100, // Paystack uses kobo (smallest currency unit)
      email: donorEmail,
      currency,
      isMonthly
    });

    // Demo alert for now
    alert(
      `🔒 Paystack Payment Gateway\n\n` +
      `Amount: ₦${parseFloat(amount).toLocaleString()}\n` +
      `Email: ${donorEmail}\n` +
      `Type: ${isMonthly ? 'Monthly Subscription' : 'One-time Donation'}\n\n` +
      `⚠️ Note: Payment processing requires Supabase connection.\n` +
      `Once connected, you'll be redirected to Paystack's secure payment page.`
    );

    onSuccess?.();
  };

  const initiateStripePayment = async () => {
    // Stripe payment initialization
    // This will be implemented with Supabase backend
    console.log('Initiating Stripe payment:', {
      amount: parseFloat(amount) * 100, // Stripe uses cents/smallest currency unit
      currency: currency.toLowerCase(),
      email: donorEmail,
      isMonthly
    });

    // Demo alert for now
    const symbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£' };
    alert(
      `🔒 Stripe Payment Gateway\n\n` +
      `Amount: ${symbols[currency]}${parseFloat(amount).toLocaleString()}\n` +
      `Email: ${donorEmail}\n` +
      `Type: ${isMonthly ? 'Monthly Subscription' : 'One-time Donation'}\n\n` +
      `⚠️ Note: Payment processing requires Supabase connection.\n` +
      `Once connected, you'll be redirected to Stripe's secure checkout.`
    );

    onSuccess?.();
  };

  return (
    <div className="space-y-4">
      {/* Payment Gateway Info */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="flex items-center gap-3 mb-2">
          {gatewayInfo.icon}
          <div>
            <p className="font-semibold text-gray-900">{gatewayInfo.name}</p>
            <p className="text-xs text-gray-600">{gatewayInfo.description}</p>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-gray-600">Currency:</span>
              <span className="ml-2 font-semibold text-gray-900">{currency}</span>
            </div>
            <div>
              <span className="text-gray-600">Type:</span>
              <span className="ml-2 font-semibold text-gray-900">
                {isMonthly ? 'Monthly' : 'One-time'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Button */}
      <Button
        className={`w-full py-6 text-lg ${gatewayInfo.color}`}
        onClick={handlePayment}
        disabled={isProcessing}
      >
        {isProcessing ? (
          <>Processing...</>
        ) : (
          <>
            Proceed to {gatewayInfo.name}
          </>
        )}
      </Button>

      {/* Security Notice */}
      <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-1">
        <ShieldCheck className="w-4 h-4" />
        Secure payment processing. Tax-deductible in eligible countries
      </p>

      {/* Integration Notes */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
        <p className="font-semibold mb-1">⚠️ Development Mode</p>
        <p>
          Payment gateway integration requires Supabase connection to securely process
          transactions. Once connected, donations will be processed through{' '}
          {currency === 'NGN' ? 'Paystack' : 'Stripe'}.
        </p>
      </div>
    </div>
  );
}
