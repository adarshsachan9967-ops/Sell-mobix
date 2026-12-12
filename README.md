# SELL MOBIX Ecosystem

Sell Mobix is an all-in-one platform for device buyback, refurbished device sales, repairs, partner management, and delivery logistics.

## Project Structure

```
sell-mobix/
├── sell-mobix/            # Next.js 15 Web Application & Backend API
├── sell-mobix-admin/      # Flutter Admin Management App
├── sell-mobix-user/       # Flutter Customer App
├── sell-mobix-delivery/   # Flutter Executive / Delivery App
├── sell-mobix-partner/    # Flutter Partner / Merchant App
├── atlas-credentials.env  # MongoDB Atlas Credentials
├── .env                   # Project Environment Configuration
└── .env.example           # Environment Template
```

## Tech Stack & Integrations

- **Web Frontend & API**: Next.js 15, React 19, Tailwind CSS, TypeScript
- **Mobile Applications**: Flutter & Dart (Sizer, GoRouter, CachedNetworkImage)
- **Database**: MongoDB Atlas
- **Storage & CDN**: ImageKit (Folder: `sellmobix`)
- **Authentication**: Supabase SSR / Client Auth

## Getting Started

### Web App (`sell-mobix`)
```bash
cd sell-mobix
npm install
npm run dev
```

### Mobile Apps (`sell-mobix-admin`, `sell-mobix-user`, `sell-mobix-delivery`, `sell-mobix-partner`)
```bash
cd sell-mobix-admin # or sell-mobix-user, sell-mobix-delivery, sell-mobix-partner
flutter pub get
flutter run
```
