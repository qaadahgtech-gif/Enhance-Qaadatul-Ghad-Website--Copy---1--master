# Qaadatul-Ghad Islamic Foundation Website

**Leaders of Tomorrow** (قادة الغد) - Empowering Muslim Youth Through Technology

## 🌟 Overview

A comprehensive website for the Qaadatul-Ghad Islamic Foundation, featuring:
- Multi-language support (English + Arabic elements)
- Multi-currency donation system (USD, NGN, GBP, EUR)
- Interactive programs showcase
- Student projects gallery
- Team profiles and advisory board
- Application forms for sponsorship, volunteering, and partnerships

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

## 📁 Project Structure

```
qaadatul-ghad-website/
├── src/
│   ├── app/
│   │   ├── App.tsx                    # Main application
│   │   └── components/
│   │       ├── DonationPayment.tsx    # Payment integration
│   │       ├── figma/
│   │       │   └── ImageWithFallback.tsx
│   │       └── ui/                    # Shadcn UI components
│   ├── imports/
│   │   └── Qaadatul-Ghad_Logo_(2).png # Custom logo
│   └── styles/
│       ├── fonts.css
│       ├── globals.css
│       ├── index.css
│       ├── tailwind.css
│       └── theme.css
├── package.json
├── vite.config.ts
├── postcss.config.mjs
└── PAYMENT_INTEGRATION.md             # Payment setup guide
```

## 💳 Payment Integration

The website supports multi-currency donations through:
- **Paystack** for Nigerian Naira (NGN)
- **Stripe** for international currencies (USD, EUR, GBP)

### Setup Required

1. **Connect Supabase Project**
   - Sign up at [supabase.com](https://supabase.com)
   - Create a new project
   - Get your project URL and API keys

2. **Configure Database**
   - Run the SQL schema from `PAYMENT_INTEGRATION.md`
   - Creates `donations` and `payment_webhooks` tables

3. **Add API Keys**
   - Paystack: Get keys from [paystack.com](https://paystack.com)
   - Stripe: Get keys from [stripe.com](https://stripe.com)
   - Store securely in Supabase secrets

4. **Deploy Edge Functions**
   - `initialize-payment`: Handles payment initiation
   - `payment-webhook`: Processes payment callbacks

See `PAYMENT_INTEGRATION.md` for detailed instructions.

## 🎨 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite 6
- **UI Components**: Radix UI, Material UI, Shadcn
- **Animations**: Motion (Framer Motion)
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Carousel**: React Slick
- **Backend**: Supabase (Edge Functions + PostgreSQL)

## 🌈 Features

### Implemented
✅ Responsive navigation with animated transitions  
✅ Hero section with image carousel  
✅ About section (Mission, Vision, Islamic values)  
✅ "What We Do" section with 8 objectives  
✅ Impact statistics (500+ youth sponsored)  
✅ 4 programs showcase  
✅ 6 student projects  
✅ Team section (4 members + 3 advisors)  
✅ Gallery with 9 images  
✅ Multi-currency donation forms  
✅ Application forms (sponsorship, volunteer, partner)  
✅ Contact information  
✅ Islamic aesthetics (emerald green, Arabic text)  

### Pending
⏳ Supabase backend connection  
⏳ Payment gateway integration  
⏳ Form submission handlers  
⏳ Email notifications  

## 🎯 Key Sections

1. **Home** - Hero carousel with call-to-action
2. **About** - Mission, vision, Islamic foundation
3. **What We Do** - Technology & Da'wah programs
4. **Programs** - Software training, mentorship, scholarships
5. **Projects** - Student-built applications
6. **Team** - Staff and advisory board
7. **Gallery** - Photos from events and workshops
8. **Donate** - Multi-currency donation system
9. **Apply** - Forms for sponsorship and volunteering

## 🔐 Security

- API keys stored in environment variables
- Webhook signature verification
- Backend amount validation
- Database Row Level Security (RLS)
- CORS configuration
- Rate limiting (to be implemented)

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly navigation
- Optimized images

## 🌍 Multi-Currency Support

| Currency | Symbol | Payment Gateway | Example Amounts |
|----------|--------|----------------|-----------------|
| USD      | $      | Stripe         | $50, $250, $1000 |
| NGN      | ₦      | Paystack       | ₦25k, ₦125k, ₦500k |
| GBP      | £      | Stripe         | £40, £200, £800 |
| EUR      | €      | Stripe         | €45, €225, €900 |

## 📝 To-Do

- [ ] Connect Supabase project
- [ ] Set up payment webhooks
- [ ] Implement form submission handlers
- [ ] Add email notifications (SendGrid/Resend)
- [ ] Create admin dashboard
- [ ] Add analytics (Google Analytics/Plausible)
- [ ] Implement search functionality
- [ ] Add blog/news section
- [ ] SEO optimization
- [ ] Accessibility audit (WCAG 2.1)

## 🤝 Contributing

This is a private project for Qaadatul-Ghad Islamic Foundation. For inquiries:
- Email: info@qaadatulghad.org
- Website: www.qaadatulghad.org

## 📄 License

© 2026 Qaadatul-Ghad Islamic Foundation for Technology. All rights reserved.

## 🙏 Credits

- **Foundation**: Qaadatul-Ghad Islamic Foundation
- **Design**: Custom emerald-green Islamic aesthetic
- **Images**: Unsplash (see ATTRIBUTIONS.md)
- **UI Components**: Shadcn UI, Radix UI, Material UI
- **Icons**: Lucide React

---

**Built with ❤️ for the Muslim youth community**

قادة الغد - Leaders of Tomorrow
