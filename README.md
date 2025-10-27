<div align="center">
  <img src="public/scitalk-logo.svg" alt="SciTalk Logo" width="120" height="120">
  
  # SciTalk Frontend
  
  **AI-powered voice transcription and scientific text processing**
  
  Vue.js frontend application
</div>

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Access at http://localhost:5173
```

### Build for Production

```bash
npm run build
```

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/scitalk)

### Manual Deployment

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel --prod
```

### Environment Variables

After deploying, set your Lambda backend URL in Vercel:

1. Go to your Vercel project settings
2. Navigate to **Environment Variables**
3. Add: `VITE_API_URL` = `https://your-lambda-function-url.lambda-url.us-east-1.on.aws`
4. Redeploy

Or update `vercel.json` before deploying:

```json
{
  "env": {
    "VITE_API_URL": "https://your-actual-lambda-url"
  }
}
```

## 🔧 Configuration

### Connect to Backend

Update the API URL in your environment:

**Development** (`.env.local`):
```bash
VITE_API_URL=http://localhost:8000
```

**Production** (Vercel environment variables):
```bash
VITE_API_URL=https://your-lambda-function-url.lambda-url.us-east-1.on.aws
```

## 📋 Features

- 🎙️ Real-time voice recording
- 🔄 Live transcription (Chrome/Edge/Safari)
- 🤖 AI-powered scientific text processing
- 📝 Edit and download transcriptions
- 🧪 Chemical formula formatting
- 📊 Structured scientific output
- 💾 Copy and export functionality

## 🛠️ Tech Stack

- **Framework:** Vue 3 (Composition API)
- **Build Tool:** Vite
- **Language:** TypeScript
- **HTTP Client:** Axios
- **Styling:** CSS3 with modern animations
- **APIs:** Web Speech API, MediaRecorder API

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── LandingPage.vue      # Landing page
│   │   └── voiceRecorder.vue    # Voice recorder component
│   ├── App.vue                  # Main app component
│   ├── main.ts                  # App entry point
│   └── style.css               # Global styles
├── public/                     # Static assets
├── index.html                  # HTML template
├── vite.config.ts             # Vite configuration
├── vercel.json                # Vercel deployment config
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🎨 Customization

### Update API Endpoint

Edit the API base URL in your components:

```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
```

### Modify Styling

Global styles are in `src/style.css`
Component-specific styles are in each `.vue` file's `<style>` section

## 📚 Documentation

- **[Vue 3 Docs](https://vuejs.org/)**
- **[Vite Docs](https://vitejs.dev/)**
- **[Vercel Docs](https://vercel.com/docs)**

## 🧪 Browser Compatibility

- **Full Features:** Chrome, Edge, Safari (Real-time transcription)
- **Limited Features:** Firefox (No live transcription, full transcription available after recording)

## 🚀 Performance

- Fast build times with Vite
- Optimized bundle size
- Lazy loading components
- CDN delivery via Vercel

---

**Made with ❤️ for Science**
