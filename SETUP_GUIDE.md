# DevLinks Setup Guide

Welcome to your DevLinks project! This guide will help you set up the complete stack: Vue.js frontend, Hono backend on Cloudflare Workers, and Firestore database.

## Project Overview

- **Frontend**: Vue.js 3 with TypeScript
- **Backend**: Hono framework on Cloudflare Workers
- **Database**: Firebase Firestore (NoSQL)
- **Deployment**: Cloudflare Workers (edge computing)

## Step 1: Set Up Firebase/Firestore

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" (or select existing)
3. Name it `devlinks-practice` or your preferred name
4. Enable Google Analytics if you want (optional)
5. Click "Create project"

### Enable Firestore
1. In your project dashboard, click "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location (choose the default)

### Get API Credentials
1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps" section
3. Click "Add app" → Web app (</>)
4. Register your app with name "DevLinks"
5. Copy the Firebase config values - you'll need:
   - `apiKey`
   - `projectId`

## Step 2: Set Up Cloudflare Workers

1. Go to [Cloudflare](https://dash.cloudflare.com/)
2. Sign up for a free account
3. Verify your email

### Install Wrangler CLI
```bash
npm install -g wrangler
```

## Step 3: Configure Backend Environment

1. Navigate to your backend directory:
```bash
cd devlinks-backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `wrangler.toml` with your Firebase credentials:
```toml
[vars]
FIRESTORE_API_KEY = "your-actual-api-key-here"
FIRESTORE_PROJECT_ID = "your-actual-project-id-here"
```

## Step 4: Deploy Backend

1. Login to Cloudflare:
```bash
wrangler auth login
```

2. Deploy your backend:
```bash
npm run deploy
```

3. Copy the deployment URL (it will look like: `https://devlinks-backend.yourname.workers.dev`)

## Step 5: Configure Frontend

1. Navigate back to frontend:
```bash
cd ../devlinks
```

2. Create environment file:
```bash
# Create .env file in the frontend root directory
echo "VITE_API_URL=https://devlinks-backend.yourname.workers.dev" > .env
```

## Step 6: Test Everything

### Start Frontend Development Server
```bash
npm run dev
```

### Test Backend Locally (Optional)
```bash
cd ../devlinks-backend
wrangler dev
```

## API Endpoints

Your backend provides these endpoints:

- `GET /links` - Fetch all links
- `POST /links` - Create new link (body: `{title, url}`)
- `DELETE /links/:id` - Delete link by ID

## Project Structure

```
devlinks/                    # Frontend (Vue.js)
├── src/
│   ├── components/
│   │   ├── AddLinkForm.vue
│   │   └── LinkCard.vue
│   ├── services/
│   │   └── api.ts
│   └── App.vue
├── package.json
└── .env

devlinks-backend/           # Backend (Hono + Cloudflare)
├── src/
│   └── index.ts
├── wrangler.toml
└── package.json
```

## Troubleshooting

### Frontend Issues
- Make sure `.env` file exists with correct API URL
- Check browser console for errors
- Verify API URL starts with `https://`

### Backend Issues
- Check Wrangler is logged in: `wrangler auth status`
- Verify Firebase credentials in `wrangler.toml`
- Check Cloudflare dashboard for deployment logs

### Firestore Issues
- Ensure Firestore is in "test mode" for development
- Verify API key and project ID are correct
- Check Firebase Console for any security rules

## Development Workflow

1. **Frontend changes**: Edit Vue components, restart dev server if needed
2. **Backend changes**: Edit `src/index.ts`, redeploy with `npm run deploy`
3. **Database changes**: Modify Firestore security rules in Firebase Console

## Next Steps

- Add user authentication (Firebase Auth)
- Add link categories/tags
- Implement search functionality
- Add link validation (check if URLs are reachable)
- Deploy frontend to Vercel/Netlify

## Resources

- [Vue.js Documentation](https://vuejs.org/)
- [Hono Documentation](https://hono.dev/)
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Firebase Documentation](https://firebase.google.com/docs)

Good luck with your first day at Maytronics! 🚀
