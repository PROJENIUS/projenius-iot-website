# ProJenius IoT Website – Credentials Setup

## 1. Resend API Configuration

Purpose: Sending emails from the website.

Required variable:
```env
RESEND_API_KEY=YOUR_RESEND_API_KEY
```

Setup:
1. Visit https://resend.com/
2. Create an account.
3. Generate an API key.
4. Add the key to your local `.env` file.

## 2. Firebase Configuration (If Used)

Purpose: Authentication, database and storage.

Required variables:
```env
FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
FIREBASE_AUTH_DOMAIN=YOUR_FIREBASE_AUTH_DOMAIN
FIREBASE_PROJECT_ID=YOUR_FIREBASE_PROJECT_ID
FIREBASE_STORAGE_BUCKET=YOUR_FIREBASE_STORAGE_BUCKET
FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
FIREBASE_APP_ID=YOUR_FIREBASE_APP_ID
```

## 3. Environment Setup

1. Create a `.env` file in the project root.
2. Copy the required variable names.
3. Replace placeholders with your actual credentials.
4. Never upload actual secrets to GitHub.

## 4. Vercel Deployment

1. Open Vercel Dashboard.
2. Select the ProJenius IoT project.
3. Navigate to Settings → Environment Variables.
4. Add the required production environment variables.
5. Redeploy the application.

## Security Guidelines

- Never expose private API keys.
- Never commit `.env` files.
- Use Vercel Environment Variables for production secrets.
- Rotate any API key accidentally exposed.