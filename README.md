# LSTM Neural Networks - Word Predictor

A modern React + TypeScript application for word prediction using LSTM neural networks, integrated with Gemini API.

## Features

- 🚀 Real-time word prediction
- 🎨 Modern UI with Tailwind CSS
- ⚡ Built with Vite for fast development
- 🔄 Auto-prediction as you type
- 📱 Responsive design

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/LSTM-Neural-Networks.git
cd LSTM-Neural-Networks
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_API_URL=http://127.0.0.1:8000
```

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:8080`

## Building for Production

```bash
npm run build
```

For GitHub Pages deployment:
```bash
npm run build:gh-pages
```

## Deployment to GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Setup Instructions

1. **Enable GitHub Pages in your repository:**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under "Source", select **GitHub Actions**

2. **Push your code:**
   - The workflow will automatically deploy when you push to `main` or `master` branch
   - Or manually trigger it from **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**

3. **Your site will be available at:**
   ```
   https://yourusername.github.io/LSTM-Neural-Networks/
   ```

### Manual Deployment

If you prefer to deploy manually:

```bash
# Build for GitHub Pages
npm run build:gh-pages

# The dist folder is ready to be deployed
# You can use gh-pages package or deploy manually
```

## Project Structure

```
LSTM-Neural-Networks/
├── src/
│   ├── assets/
│   │   ├── components/    # Reusable UI components
│   │   └── pages/         # Page components
│   └── App.tsx           # Main app component
├── public/                # Static assets
├── .github/
│   └── workflows/        # GitHub Actions workflows
└── vite.config.ts        # Vite configuration
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Radix UI** - UI components
- **React Router** - Routing

## Environment Variables

- `VITE_API_URL` - Backend API endpoint (default: `http://127.0.0.1:8000`)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
