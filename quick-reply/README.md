# QuickReply - Backend Server

> Java Spring Boot REST API for AI-powered email reply generation using Google Gemini

## 📋 Overview

QuickReply Backend is a robust RESTful API server built with Spring Boot that leverages Google's Gemini AI to generate intelligent, context-aware email replies. The server processes incoming email content and tone preferences, communicates with the Gemini API, and returns professionally crafted responses.

## ✨ Features

- **RESTful API**: Clean REST endpoints for email reply generation
- **Gemini AI Integration**: Powered by Google's Gemini large language model
- **Tone Customization**: Support for multiple tones (Formal, Casual, Friendly, Professional)
- **Reactive HTTP Client**: WebClient for non-blocking API calls
- **CORS Enabled**: Cross-Origin Resource Sharing configured for frontend integration
- **Environment-Based Configuration**: Secure API key management via environment variables
- **Error Handling**: Robust exception handling and response parsing
- **Lombok Integration**: Reduced boilerplate code for cleaner implementation

## 🛠️ Technology Stack

- **Framework**: Spring Boot 3.5.7
- **Language**: Java 21
- **Build Tool**: Maven
- **HTTP Client**: Spring WebFlux (WebClient)
- **AI Provider**: Google Gemini API
- **Libraries**:
  - Spring Boot Starter Web
  - Spring Boot Starter WebFlux
  - Project Lombok
  - Jackson (JSON Processing)

## 📦 Project Structure

```
quick-reply/
├── src/
│   ├── main/
│   │   ├── java/com/email/writer/
│   │   │   ├── QuickReplyApplication.java       # Main application entry point
│   │   │   ├── controllers/
│   │   │   │   └── EmailGeneratorController.java # REST controller
│   │   │   ├── dto/
│   │   │   │   └── EmailRequest.java             # Request DTO
│   │   │   └── service/
│   │   │       └── EmailGeneratorService.java    # Business logic & Gemini integration
│   │   └── resources/
│   │       └── application.properties             # Configuration
│   └── test/                                      # Test files
├── pom.xml                                        # Maven dependencies
├── mvnw                                           # Maven wrapper (Unix)
├── mvnw.cmd                                       # Maven wrapper (Windows)
└── README.md                                      # This file
```

## 🚀 Installation

### Prerequisites

- **Java**: JDK 21 or higher
- **Maven**: 3.6+ (or use included Maven wrapper)
- **Google Gemini API Key**: Obtain from [Google AI Studio](https://makersuite.google.com/app/apikey)

### Setup Steps

1. **Clone the repository** (if not already done)

2. **Navigate to the project directory**:
   ```bash
   cd quick-reply
   ```

3. **Configure Environment Variables**:
   
   Set the following environment variables with your Gemini API credentials:
   
   **On Windows (Command Prompt)**:
   ```cmd
   set GEMINI_KEY=your_gemini_api_key_here
   set GEMINI_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
   ```
   
   **On Windows (PowerShell)**:
   ```powershell
   $env:GEMINI_KEY="your_gemini_api_key_here"
   $env:GEMINI_URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent"
   ```
   
   **On Linux/Mac**:
   ```bash
   export GEMINI_KEY=your_gemini_api_key_here
   export GEMINI_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
   ```

4. **Build the project**:
   ```bash
   ./mvnw clean install
   ```
   
   Or on Windows:
   ```cmd
   mvnw.cmd clean install
   ```

5. **Run the application**:
   ```bash
   ./mvnw spring-boot:run
   ```
   
   Or on Windows:
   ```cmd
   mvnw.cmd spring-boot:run
   ```

6. The server will start on **http://localhost:8080**

## 📝 API Documentation

### Generate Email Reply

Generates an AI-powered email reply based on the provided content and tone.

**Endpoint**: `POST /api/email/generate`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "emailContent": "The original email content to reply to",
  "tone": "professional"
}
```

**Parameters**:
- `emailContent` (String, required): The content of the email to reply to
- `tone` (String, optional): The desired tone of the reply
  - Supported values: `formal`, `casual`, `friendly`, `professional`
  - Default: Professional tone if not specified

**Response**:
```
200 OK
Content-Type: text/plain

The generated email reply text...
```

**Example cURL Request**:
```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
    "emailContent": "Hi, I would like to schedule a meeting to discuss the project timeline.",
    "tone": "professional"
  }'
```

**Example Response**:
```
Dear [Name],

Thank you for reaching out. I would be happy to schedule a meeting to discuss the project timeline.

I am available [suggested times]. Please let me know what works best for you.

Looking forward to our discussion.

Best regards
```

## ⚙️ Configuration

### Application Properties

The server configuration is managed in `src/main/resources/application.properties`:

```properties
spring.application.name=quick-reply

# Gemini API Configuration
gemini.api.key=${GEMINI_KEY}
gemini.api.url=${GEMINI_URL}
```

### Default Server Port

The application runs on port **8080** by default. To change the port, add to `application.properties`:

```properties
server.port=8090
```

### CORS Configuration

CORS is enabled for all origins (`@CrossOrigin(origins = "*")`) in the controller. For production, configure specific origins:

```java
@CrossOrigin(origins = "https://your-frontend-domain.com")
```

## 🔧 Development

### Running in Development Mode

```bash
./mvnw spring-boot:run
```

The server will automatically restart on code changes if using Spring Boot DevTools.

### Running Tests

```bash
./mvnw test
```

### Building JAR File

```bash
./mvnw clean package
```

The executable JAR will be created in the `target/` directory:
```bash
java -jar target/quick-reply-0.0.1-SNAPSHOT.jar
```

### Code Structure

**Controller Layer** (`EmailGeneratorController`):
- Handles HTTP requests
- Maps endpoints
- Manages CORS configuration

**Service Layer** (`EmailGeneratorService`):
- Business logic implementation
- Gemini API integration
- Prompt engineering
- Response parsing

**DTO Layer** (`EmailRequest`):
- Data transfer objects
- Request/response models

## 🔗 Integration

### Frontend Integration

This backend serves the following applications:

1. **React Frontend** (`frontend/` folder)
   - Web-based UI for email reply generation
   - Connects to `http://localhost:8080/api/email/generate`

2. **Chrome Extension** (`email-writer-ext/` folder)
   - Gmail integration extension
   - Injects AI reply functionality directly into Gmail

### API Client Examples

**JavaScript/Axios**:
```javascript
const response = await axios.post('http://localhost:8080/api/email/generate', {
  emailContent: 'Your email content here',
  tone: 'professional'
});
console.log(response.data);
```

**Java**:
```java
RestTemplate restTemplate = new RestTemplate();
EmailRequest request = new EmailRequest();
request.setEmailContent("Your email content");
request.setTone("professional");

String response = restTemplate.postForObject(
  "http://localhost:8080/api/email/generate",
  request,
  String.class
);
```

## 🐛 Troubleshooting

### "Error extracting Gemini response"

- **Verify API Key**: Ensure `GEMINI_KEY` is set correctly
- **Check API URL**: Confirm `GEMINI_URL` is the correct Gemini endpoint
- **API Quota**: Check if you've exceeded your Gemini API quota
- **Network Issues**: Ensure your server can reach Google's API

### Port 8080 Already in Use

```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (Windows)
taskkill /PID <process_id> /F

# Or change the port in application.properties
server.port=8090
```

### CORS Errors from Frontend

- Verify `@CrossOrigin` annotation is present in the controller
- For production, configure specific allowed origins
- Check that the frontend is making requests to the correct port

### Environment Variables Not Loading

- Restart your IDE/terminal after setting environment variables
- Verify variables are set: `echo %GEMINI_KEY%` (Windows) or `echo $GEMINI_KEY` (Linux/Mac)
- For persistent configuration, add to system environment variables

## 📊 Gemini API Details

### Model Used
- **Model**: Gemini Pro (`gemini-pro`)
- **Provider**: Google Generative AI

### API Endpoint Format
```
https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY
```

### Request Structure
The service constructs prompts with:
- Clear instructions for professional email generation
- User-specified tone preferences
- Original email content for context

### Response Parsing
The service extracts the generated text from Gemini's JSON response structure:
```
candidates[0].content.parts[0].text
```

## 🚀 Deployment

### Building for Production

```bash
./mvnw clean package -DskipTests
```

### Running in Production

```bash
java -jar target/quick-reply-0.0.1-SNAPSHOT.jar
```

### Docker Deployment (Optional)

Create a `Dockerfile`:
```dockerfile
FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app
COPY target/quick-reply-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Build and run:
```bash
docker build -t quickreply-backend .
docker run -p 8080:8080 \
  -e GEMINI_KEY=your_key \
  -e GEMINI_URL=your_url \
  quickreply-backend
```

### Cloud Deployment Options

- **Heroku**: Deploy using Git with environment variables
- **AWS Elastic Beanstalk**: Upload JAR file
- **Google Cloud Run**: Containerize and deploy
- **Azure App Service**: Deploy Spring Boot app directly

## 📈 Performance Optimization

- **WebClient**: Non-blocking reactive HTTP client for better performance
- **Connection Pooling**: WebClient manages connection pools automatically
- **Async Processing**: Consider `@Async` for long-running operations
- **Caching**: Implement caching for repeated requests (optional)

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Write tests for new functionality
5. Commit: `git commit -m 'Add my feature'`
6. Push: `git push origin feature/my-feature`
7. Create a Pull Request

## 📄 License

This project is part of the QuickReply application suite.

## 🔒 Security Best Practices

- **API Keys**: Never commit API keys to version control
- **Environment Variables**: Use environment variables for sensitive data
- **HTTPS**: Use HTTPS in production environments
- **CORS**: Configure specific origins instead of `*` in production
- **Rate Limiting**: Consider implementing rate limiting for API endpoints
- **Input Validation**: Validate and sanitize all user inputs

## 📧 Support

For issues, questions, or feature requests, please contact the development team or create an issue in the project repository.

---

**Built with ☕ using Spring Boot and Google Gemini AI**
