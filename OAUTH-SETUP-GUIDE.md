# 🔐 OAuth Setup Guide - GitHub & Google Login

## ✅ What's Implemented

- ✅ GitHub OAuth login (with email scope)
- ✅ Google OAuth login  
- ✅ Email/password authentication
- ✅ Beautiful login/signup UI with OAuth buttons
- ✅ Automatic Firestore user document creation
- ✅ All authentication methods work together

## 📋 Setup Instructions

### Part 1: GitHub OAuth Setup (10 minutes)

#### Step 1: Create GitHub OAuth App

1. Go to: https://github.com/settings/developers
2. Click **"New OAuth App"** or **"Register a new application"**
3. Fill in the form:
   - **Application name:** `GrowthSpace`
   - **Homepage URL:** `http://localhost:3000` (for local testing)
   - **Authorization callback URL:** `http://localhost:3000/` (local)
   
   **For Production (Vercel):**
   - **Homepage URL:** `https://syedslearninghub.vercel.app`
   - **Authorization callback URL:** `https://syedslearninghub.vercel.app/`

4. Click **"Register application"**
5. You'll see: **Client ID** and **Client Secret**
6. Keep these tabs open - you'll need them in Firebase

#### Step 2: Add GitHub to Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Authentication** (left sidebar)
4. Click **"Sign-in method"** tab
5. Click **"+ Add new provider"**
6. Select **"GitHub"**
7. Toggle **"Enable"** ON
8. Paste your GitHub credentials:
   - **Client ID:** From GitHub OAuth App
   - **Client secret:** From GitHub OAuth App
9. Copy the **Authorization callback URL** from Firebase
10. Go back to GitHub and update the callback URL with Firebase's URL
11. Click **"Save"** in Firebase

✅ **GitHub OAuth is now enabled!**

---

### Part 2: Google OAuth Setup (10 minutes)

#### Step 1: Create Google OAuth Credentials

1. Go to: https://console.cloud.google.com/
2. Create a new project (if you don't have one):
   - Click project dropdown (top)
   - Click **"NEW PROJECT"**
   - Name: `GrowthSpace`
   - Click **"Create"**

3. Wait for project to be created, then select it

4. Go to **"APIs & Services"** (left sidebar)
5. Click **"Credentials"**
6. Click **"+ CREATE CREDENTIALS"**
7. Select **"OAuth client ID"**
8. If asked, click **"Configure OAuth consent screen"** first:
   - User type: **"External"**
   - Click **"Create"**
   - Fill in app details:
     - App name: `GrowthSpace`
     - User support email: Your email
     - Developer contact: Your email
   - Click **"Save and Continue"**
   - On "Scopes" page, click **"Save and Continue"**
   - On "Test users" page, click **"Save and Continue"**
   - Review and click **"Back to Dashboard"**

9. Go back to **Credentials**
10. Click **"+ CREATE CREDENTIALS"** again
11. Select **"OAuth client ID"**
12. Application type: **"Web application"**
13. Add authorized JavaScript origins:
    - `http://localhost:3000` (local)
    - `https://syedslearninghub.vercel.app` (production)
14. Add authorized redirect URIs:
    - `http://localhost:3000/` (local)
    - `https://syedslearninghub.vercel.app/` (production)
15. Click **"Create"**
16. Copy **Client ID** and **Client secret**

#### Step 2: Add Google to Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Authentication** → **Sign-in method**
4. Click **"+ Add new provider"**
5. Select **"Google"**
6. Toggle **"Enable"** ON
7. Select **Project** from dropdown (should auto-populate)
8. Click **"Save"**

✅ **Google OAuth is now enabled!**

---

## 🧪 Test Local Development

### Step 1: Restart Dev Server

```bash
npm run dev
```

### Step 2: Test GitHub Login

1. Open: http://localhost:3000/signup
2. Click **"Sign up with GitHub"**
3. Browser opens GitHub authorization page
4. Click **"Authorize [your-username]"**
5. Should redirect back to dashboard ✅

### Step 3: Test Google Login

1. Open: http://localhost:3000/login
2. Click **"Log in with Google"**
3. Browser opens Google login page
4. Select your Google account
5. Click **"Allow"** for permissions
6. Should redirect back to dashboard ✅

### Step 4: Test Email/Password

1. Open: http://localhost:3000/signup
2. Fill in name, email, password
3. Click **"Sign Up"**
4. Should redirect to dashboard ✅

---

## 🚀 Deploy to Vercel with OAuth

### Step 1: Update GitHub OAuth App

1. Go to: https://github.com/settings/developers
2. Find your OAuth app
3. Update **Authorization callback URL:**
   ```
   https://syedslearninghub.vercel.app/
   ```

### Step 2: Update Google Credentials

1. Go to: https://console.cloud.google.com/
2. Go to **APIs & Services** → **Credentials**
3. Find your OAuth client
4. Edit it and add to authorized URIs:
   ```
   https://syedslearninghub.vercel.app/
   ```

### Step 3: Redeploy to Vercel

1. Go to: https://vercel.com/dashboard/syedslearninghub
2. Click **"Deployments"**
3. Click **...** on latest deployment
4. Click **"Redeploy"**
5. Wait 2-3 minutes

### Step 4: Test Production

1. Visit: https://syedslearninghub.vercel.app/signup
2. Test GitHub login
3. Test Google login
4. Both should work ✅

---

## 📱 What Gets Stored

When user signs up with GitHub/Google, Firestore stores:

```javascript
users/[userId]/ {
  displayName: "GitHub Username",
  email: "user@github.com",
  photoURL: "https://avatars.githubusercontent.com/...",
  provider: "github",  // or "google"
  createdAt: "2024-12-02T...",
  progress: {
    "sap-ewm": {completedTopics: 0, totalTopics: 120},
    "ai-ml": {completedTopics: 0, totalTopics: 100},
    "arabic": {completedTopics: 0, totalTopics: 40},
    "german": {completedTopics: 0, totalTopics: 40}
  }
}
```

---

## ⚠️ Common Issues

### Issue: "Authorization failed" or "Redirect URI mismatch"

**Solution:**
- Check callback URL matches between OAuth provider and Firebase
- For local: should be `http://localhost:3000/`
- For production: should be `https://syedslearninghub.vercel.app/`
- Clear browser cookies and try again

### Issue: GitHub says "Authorization callback URL not provided"

**Solution:**
- In GitHub OAuth app settings, make sure callback URL is set
- Format should be: `https://your-domain.com/`
- Include trailing slash!

### Issue: Google login gives permission error

**Solution:**
- Make sure OAuth consent screen is configured
- Add your email as test user if in development mode
- Check scopes are correct
- Clear browser cookies

### Issue: User data not in Firestore

**Solution:**
- Check Firestore database exists
- Check security rules allow writes
- Check browser console for errors (F12)
- Try a different OAuth provider

---

## 🔐 Security Notes

### Never Commit Secrets
- ✅ Client IDs and secrets stored in Firebase Console only
- ✅ Never put in `.env` for OAuth (Firebase handles it)
- ✅ Vercel doesn't need OAuth credentials (Firebase handles it)

### Production Best Practices
- ✅ Use HTTPS URLs only in production
- ✅ Regenerate secrets periodically
- ✅ Monitor OAuth apps in GitHub/Google console
- ✅ Remove test accounts before launch

---

## 📊 Expected Result

### Login/Signup Page Now Has:

```
┌─────────────────────────────┐
│   GrowthSpace Logo          │
│   Welcome Back / Sign Up    │
│                             │
│  [GitHub Button] ───────────│─→ GitHub Auth
│  [Google Button] ───────────│─→ Google Auth
│                             │
│  ─────── OR ───────         │
│                             │
│  [Email Form]  ─────────────│─→ Email/Password
│                             │
└─────────────────────────────┘
```

---

## ✅ Verification Checklist

- [ ] GitHub OAuth app created
- [ ] Google OAuth credentials created
- [ ] GitHub enabled in Firebase
- [ ] Google enabled in Firebase
- [ ] Local GitHub login tested ✓
- [ ] Local Google login tested ✓
- [ ] Local email login tested ✓
- [ ] Vercel URLs updated in OAuth apps
- [ ] Production GitHub login tested ✓
- [ ] Production Google login tested ✓
- [ ] User data appears in Firestore ✓

---

## 🎉 You're Set!

Your app now has professional OAuth authentication! Users can:

✅ Sign up/login with GitHub  
✅ Sign up/login with Google  
✅ Sign up/login with Email  
✅ All methods create user profiles  
✅ All methods sync across devices  

---

**Last Updated:** December 2, 2024  
**Status:** OAuth Ready for Testing
