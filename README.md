# AUCAFMS - Adventist University of Central Africa Financial Management System

This project is a Vite.js frontend application for the AUCAFMS system, featuring:

- Student and Admin dashboards
- Payment management
- Contract management
- QR code scanning for exam permits
- Multi-language support (English, French, Kinyarwanda)

## Project Structure

```
aucafms-redesign/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── common/
│   │   │   └── LandingPage.jsx
│   │   ├── dashboard/
│   │   ├── payment/
│   │   └── qr/
│   ├── i18n/
│   │   └── locales/
│   │       ├── en.json
│   │       ├── fr.json
│   │       └── rw.json
│   ├── pages/
│   │   ├── AdminDashboard.jsx
│   │   ├── Contracts.jsx
│   │   ├── MakePayment.jsx
│   │   ├── QrScanner.jsx
│   │   └── StudentDashboard.jsx
│   ├── services/
│   ├── App.jsx
│   ├── i18n.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── todo.md
```

## Features

1. **Landing Page**
   - Multi-language support (EN/FR/RW)
   - Service navigation icons
   - Irembo-styled UI

2. **Admin Dashboard**
   - System status overview
   - Student statistics
   - Recent applications and financial activities
   - Data visualization placeholders

3. **Student Dashboard**
   - Financial summary
   - Payment history
   - Navigation to other student services

4. **Payment Management**
   - Make payment form
   - Transaction history
   - Receipt viewing

5. **Contract Management**
   - View existing payment contracts
   - Create new payment contracts

6. **QR Code Scanner for Exam Permits**
   - Camera-based QR scanning
   - Manual student ID entry option
   - Payment status verification
   - Conditional exam permit display
   - Student photo placeholder

## API Integration Points

The application includes placeholders for API integration:

- Student data retrieval
- Payment processing
- Contract management
- QR code verification
- Exam permit generation

All API integration points are marked with `// TODO:` comments in the code.

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Run the development server:
   ```
   npm run dev
   ```

3. Build for production:
   ```
   npm run build
   ```

## Testing the QR Scanner

For testing the QR code scanner functionality:
- Use ID "PAID123" or "24707" for successful permit display
- Use any other ID to see the payment required message
