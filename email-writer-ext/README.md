# QuickReply - Chrome Extension

> AI-powered email reply generation extension for Gmail

## 📋 Overview

QuickReply is a Chrome extension that seamlessly integrates with Gmail to provide intelligent, AI-generated email replies. With a single click, users can generate contextual and professional responses to their emails, significantly reducing the time spent on email composition.

## ✨ Features

- **Gmail Integration**: Seamlessly integrates with Gmail's compose interface
- **One-Click Reply Generation**: Generate AI-powered email responses instantly
- **Smart Context Detection**: Automatically extracts email content for context-aware replies
- **Professional Tone**: Generates replies with a professional tone suitable for business communication
- **Real-time Injection**: Dynamically inserts the "AI Reply" button into Gmail's compose toolbar
- **Automatic Content Insertion**: Generated replies are automatically inserted into the compose box

## 🛠️ Technology Stack

- **Frontend**: Vanilla JavaScript (Chrome Extension API)
- **Backend**: Java Spring Boot (separate server in `quick-reply` folder)
- **Target Platform**: Gmail Web Interface
- **Manifest Version**: 3 (Manifest V3)

## 📦 Project Structure

```
email-writer-ext/
├── manifest.json       # Extension configuration and permissions
├── content.js          # Main content script for Gmail integration
├── content.css         # Styling for injected elements
└── readme.md          # This file
```

## 🚀 Installation

### Prerequisites

1. **Backend Server**: Ensure the Java Spring Boot server is running on `http://localhost:8080`
   - The server project is located in the `quick-reply` folder
   - Start the server before using the extension

### Loading the Extension

1. **Clone or download** this repository

2. **Open Chrome** and navigate to:
   ```
   chrome://extensions/
   ```

3. **Enable Developer Mode** (toggle switch in the top-right corner)

4. **Click "Load unpacked"**

5. **Select the `email-writer-ext` folder** from your file system

6. The extension icon should now appear in your Chrome toolbar

## 🎯 Usage

1. **Open Gmail** in your Chrome browser

2. **Compose or reply** to an email

3. **Look for the "AI Reply" button** in the compose toolbar
   - The button will appear automatically when you open a compose window

4. **Click "AI Reply"** to generate a response
   - The button will show "Generating..." while processing
   - The AI-generated reply will be automatically inserted into the compose box

5. **Review and edit** the generated reply as needed

6. **Send** your email

## ⚙️ Configuration

### Backend API Endpoint

The extension communicates with the backend server at:
```
http://localhost:8080/api/email/generate
```

### Request Format

```json
{
  "emailContent": "The original email content",
  "tone": "professional"
}
```

### Permissions

The extension requires the following permissions:

- **activeTab**: To interact with the active Gmail tab
- **storage**: To store user preferences (future feature)
- **host_permissions**: 
  - `http://localhost:8080/*` - Backend server access
  - `*://mail.google.com/*` - Gmail integration

## 🔧 Development

### Modifying the Extension

1. Make changes to the source files (`content.js`, `manifest.json`, etc.)

2. Go to `chrome://extensions/`

3. Click the **Reload** button on the QuickReply extension card

4. Test your changes in Gmail

### Key Functions

- **`findComposeToolbar()`**: Locates Gmail's compose toolbar
- **`createAIButton()`**: Creates the AI Reply button element
- **`getEmailContent()`**: Extracts email content for context
- **`injectButton()`**: Injects the AI button into the toolbar
- **MutationObserver**: Monitors DOM changes to detect compose windows

## 🔗 Backend Integration

This extension requires the Java Spring Boot backend server from the `quick-reply` project:

- **Repository**: Located in the `quick-reply` folder
- **Framework**: Java Spring Boot
- **Port**: 8080
- **Endpoint**: `/api/email/generate`

Please refer to the `quick-reply` project documentation for server setup and configuration.

## 🐛 Troubleshooting

### Button Not Appearing

- Refresh the Gmail page
- Ensure the extension is enabled in `chrome://extensions/`
- Check browser console for errors (F12 → Console)

### "Network response was not ok" Error

- Verify the backend server is running on `http://localhost:8080`
- Check server logs for errors
- Ensure CORS is properly configured on the server

### Generated Reply Not Inserting

- The compose box selector might have changed
- Open browser console to check for errors
- Try refreshing Gmail

## 📝 Version History

- **v1.0** - Initial release
  - Gmail integration
  - AI-powered reply generation
  - One-click button injection

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly in Gmail
5. Submit a pull request

## 📄 License

This project is part of the QuickReply application suite.

## 🔒 Privacy & Security

- The extension only accesses email content when the "AI Reply" button is clicked
- Email data is sent to the local backend server (`localhost:8080`)
- No data is stored or transmitted to external services without user action

## 📧 Support

For issues, questions, or feature requests, please contact the development team or create an issue in the project repository.

---

**Note**: This extension is designed to work exclusively with Gmail and requires the QuickReply backend server to be running locally.
