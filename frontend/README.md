# QuickReply - Frontend Application

> A modern React-based web interface for AI-powered email reply generation

## 📋 Overview

QuickReply Frontend is a clean, user-friendly web application built with React and Material-UI that enables users to generate intelligent email replies using AI. The application provides an intuitive interface where users can input email content, select a tone, and receive professionally crafted responses instantly.

## ✨ Features

- **Simple & Intuitive UI**: Clean interface designed with Material-UI components
- **Multi-Tone Support**: Generate replies with different tones (Formal, Casual, Friendly, Professional)
- **Real-time Generation**: Instant AI-powered reply generation with loading indicators
- **Copy to Clipboard**: One-click copy functionality for generated replies
- **Responsive Design**: Optimized for all screen sizes
- **Error Handling**: Graceful error management with user feedback
- **Environment Configuration**: Easy backend URL configuration via environment variables

## 🛠️ Technology Stack

- **Framework**: React 19.1.1
- **Language**: TypeScript
- **Build Tool**: Vite 7.1.7
- **UI Library**: Material-UI (MUI) 7.3.4
- **HTTP Client**: Axios 1.13.1
- **Styling**: Emotion (MUI's styling solution)
- **State Management**: React Hooks (useState, useRef)

## 📦 Project Structure

```
frontend/
├── public/               # Static assets
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   ├── index.css        # Global styles
│   └── assets/          # Images, icons, etc.
├── .env                 # Environment variables
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── README.md           # This file
```

## 🚀 Installation

### Prerequisites

- **Node.js**: Version 16.x or higher
- **npm**: Version 7.x or higher (comes with Node.js)
- **Backend Server**: QuickReply Java Spring Boot server running on port 8080

### Setup Steps

1. **Clone the repository** (if not already done)

2. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Configure environment variables**:
   - Create or verify the `.env` file in the root of the frontend folder
   - Set the backend URL:
     ```env
     VITE_BACKEND_URL=http://localhost:8080
     ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

## 📝 Available Scripts

### Development

```bash
npm run dev
```
Starts the development server with hot module replacement (HMR).

### Build

```bash
npm run build
```
Creates an optimized production build in the `dist/` folder.

### Preview

```bash
npm run preview
```
Previews the production build locally.

### Lint

```bash
npm run lint
```
Runs ESLint to check code quality and formatting.

## 🎯 Usage

### Generating an Email Reply

1. **Enter Email Content**:
   - Paste or type the email you want to reply to in the "Email Content" text area

2. **Select Tone (Optional)**:
   - Choose from:
     - None (Default)
     - Formal
     - Casual
     - Friendly
     - Professional

3. **Generate Reply**:
   - Click the "Generate Reply" button
   - Wait for the AI to generate your response (loading indicator will appear)

4. **Copy Reply**:
   - Review the generated reply in the output field
   - Click "Copy Reply" to copy it to your clipboard
   - Paste it into your email client

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the frontend root directory:

```env
VITE_BACKEND_URL=http://localhost:8080
```

**Note**: Vite requires environment variables to be prefixed with `VITE_` to be exposed to the client.

### API Integration

The frontend communicates with the backend API at:

**Endpoint**: `POST /api/email/generate`

**Request Body**:
```json
{
  "emailContent": "The email content to reply to",
  "tone": "professional"
}
```

**Response**: Plain text string containing the generated reply

## 🎨 UI Components

### Main Components

- **Container**: MUI Container for responsive layout
- **TextField**: Multi-line input for email content and generated reply display
- **Select**: Dropdown for tone selection
- **Button**: Action buttons for generation and copying
- **CircularProgress**: Loading indicator during API calls
- **Typography**: Text components for headings and error messages

## 🔧 Development

### Code Structure

**App.tsx** contains:
- `handleGenerateReply()`: Handles API call to backend for reply generation
- `handleCopyReply()`: Copies generated reply to clipboard
- State management for email content, tone, loading, and errors

### Adding New Features

1. Modify `App.tsx` for new functionality
2. Use Material-UI components for consistent design
3. Follow TypeScript best practices
4. Test thoroughly before committing

## 🔗 Backend Integration

This frontend requires the QuickReply Java Spring Boot backend server:

- **Project Location**: `quick-reply` folder
- **Default Port**: 8080
- **Technology**: Java Spring Boot
- **API Endpoint**: `/api/email/generate`

Ensure the backend server is running before using the frontend application.

## 🐛 Troubleshooting

### "Failed to generate reply" Error

- **Verify Backend**: Ensure the Spring Boot server is running on `http://localhost:8080`
- **Check CORS**: Backend must allow requests from the frontend origin
- **Network Issues**: Check browser console for detailed error messages

### Port Already in Use

If port 5173 is already in use:
```bash
# Vite will automatically try the next available port
# Or specify a custom port in vite.config.ts
```

### Environment Variables Not Loading

- Ensure `.env` file is in the frontend root directory
- Variables must be prefixed with `VITE_`
- Restart the dev server after changing `.env`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

### Deployment Options

- **Vercel**: Connect your Git repository for automatic deployments
- **Netlify**: Drag and drop the `dist/` folder
- **AWS S3**: Upload the `dist/` folder as a static website
- **Any Static Host**: Serve the `dist/` folder

**Important**: Update the `VITE_BACKEND_URL` in your production environment to point to your hosted backend API.

## 📊 Performance

- **Vite**: Lightning-fast HMR and build times
- **Code Splitting**: Automatic code splitting for optimal loading
- **Tree Shaking**: Removes unused code in production builds
- **Minification**: Compressed JavaScript and CSS files

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m 'Add my feature'`
6. Push: `git push origin feature/my-feature`
7. Create a Pull Request

## 📄 License

This project is part of the QuickReply application suite.

## 🔒 Security

- All API calls use HTTPS in production (configure in `.env`)
- No sensitive data is stored in the frontend
- Email content is only sent to your configured backend server

## 📧 Support

For issues, questions, or feature requests, please contact the development team or create an issue in the project repository.

---

**Made with ❤️ using React, TypeScript, and Material-UI**
