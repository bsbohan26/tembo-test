# Simple Frontend Application

A clean, modern frontend application designed to connect to your Node.js backend API.

## Features

- Modern, responsive UI with gradient design
- API connection testing
- Send data to backend (POST requests)
- Fetch data from backend (GET requests)
- Real-time response display
- Error handling and status messages
- Configurable API endpoint

## File Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # Modern CSS styling
├── app.js          # JavaScript for API communication
├── package.json    # Project configuration
└── README.md       # This file
```

## Getting Started

### Method 1: Using a Simple HTTP Server

1. Install Node.js if you haven't already
2. Run the development server:
   ```bash
   npm run dev
   ```
   This will start a local server on `http://localhost:8080` and open it in your browser.

### Method 2: Open Directly in Browser

Simply open `index.html` in your web browser. Note that some browsers may block fetch requests due to CORS when opening files directly.

## Connecting to Your Backend

1. Make sure your Node.js backend is running
2. Update the "Backend API URL" field in the application (default: `http://localhost:3000/api`)
3. Click "Test Connection" to verify connectivity

## Expected Backend Endpoints

The frontend expects the following endpoints on your backend:

- `GET /api/health` - Health check endpoint
- `GET /api/data` - Fetch data from backend
- `POST /api/data` - Send data to backend

## Usage

1. **Test Connection**: Verifies that your backend is accessible
2. **Send Data**: Enter data in the textarea (JSON or plain text) and click "Send Data"
3. **Fetch Data**: Retrieve data from your backend by clicking "Fetch Data"

All responses from the backend will be displayed in the "Response from Backend" section.

## Keyboard Shortcuts

- `Ctrl + Enter` in the data input field will send the data

## Browser Compatibility

This application works in all modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## CORS Configuration

If you encounter CORS errors, add the following to your Node.js backend:

```javascript
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
});
```

Or use the `cors` package:

```javascript
const cors = require('cors');
app.use(cors());
```