# Deployment Guide

This guide will help you deploy the frontend to Vercel and connect it to your Render backend.

## Prerequisites

- Backend deployed on Render (you should have the Render URL)
- GitHub account (for connecting to Vercel)
- Vercel account (free tier works)

## Step 1: Get Your Render Backend URL

1. Go to your Render dashboard
2. Find your backend service
3. Copy the service URL (e.g., `https://your-app-name.onrender.com`)
4. Make sure your backend is running and accessible

## Step 2: Deploy Frontend to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Go to Vercel Dashboard**:
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"

3. **Import your repository**:
   - Select the repository containing `LSTM-Neural-Networks`
   - Vercel will auto-detect it's a Vite project

4. **Configure the project**:
   - **Root Directory**: Set to `LSTM-Neural-Networks` (if your repo root is the parent folder)
   - **Framework Preset**: Vite (should be auto-detected)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `dist` (default)
   - **Install Command**: `npm install` (default)

5. **Add Environment Variable**:
   - Click "Environment Variables"
   - Add a new variable:
     - **Name**: `VITE_API_URL`
     - **Value**: Your Render backend URL (e.g., `https://your-app-name.onrender.com`)
     - **Environment**: Production, Preview, Development (select all)
   - Click "Save"

6. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at `https://your-project.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Navigate to frontend directory**:
   ```bash
   cd LSTM-Neural-Networks
   ```

4. **Deploy**:
   ```bash
   vercel
   ```

5. **Add environment variable**:
   ```bash
   vercel env add VITE_API_URL
   # Enter your Render backend URL when prompted
   ```

6. **Redeploy with environment variable**:
   ```bash
   vercel --prod
   ```

## Step 3: Verify Deployment

1. **Test the frontend**:
   - Visit your Vercel deployment URL
   - Open browser developer tools (F12)
   - Go to Network tab
   - Type some text in the input field
   - Verify that requests are being made to your Render backend URL

2. **Check for CORS issues**:
   - If you see CORS errors, verify your Render backend has CORS enabled for your Vercel domain
   - Your backend already has `allow_origins=["*"]` which should work, but you can restrict it to your Vercel domain for better security

## Step 4: Update Backend CORS (Optional but Recommended)

For better security, update your Render backend to only allow your Vercel domain:

1. Edit `backend/app.py`:
   ```python
   app.add_middleware(
       CORSMiddleware,
       allow_origins=[
           "https://your-project.vercel.app",
           "http://localhost:5173",  # For local development
       ],
       allow_methods=["*"],
       allow_headers=["*"]
   )
   ```

2. Redeploy your Render backend

## Troubleshooting

### Issue: Frontend can't connect to backend

**Solution**: 
- Verify `VITE_API_URL` is set correctly in Vercel environment variables
- Check that your Render backend is running and accessible
- Verify CORS settings in your backend

### Issue: Build fails on Vercel

**Solution**:
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility (Vercel uses Node 18+ by default)

### Issue: Environment variable not working

**Solution**:
- Environment variables starting with `VITE_` are only available at build time
- After adding/updating `VITE_API_URL`, you must redeploy
- Clear browser cache if testing locally

## Local Development

For local development, create a `.env` file in `LSTM-Neural-Networks/`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Then run:
```bash
npm run dev
```

## Continuous Deployment

Vercel automatically deploys on every push to your main branch. Each deployment gets a unique preview URL, and production deployments go to your main domain.

## Support

If you encounter issues:
1. Check Vercel deployment logs
2. Check Render backend logs
3. Verify environment variables are set correctly
4. Test backend endpoint directly: `https://your-render-url.onrender.com/predict?text=hello`

