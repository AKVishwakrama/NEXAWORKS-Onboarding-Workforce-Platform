# NexaWorks: Tech Stack & Methodology

## 🛠️ Frontend Stack

| Technology | Description & Usage |
|-----------|-------------------|
| **React 18.3.1** | Component-based UI library. Used for building three role-based dashboards (Employee, HR, Manager) with reusable components. |
| **Vite 5.3.4** | Build tool & dev server. Provides instant hot module replacement during development; 10x faster than Webpack. |
| **Tailwind CSS 3.4.6** | Utility-first CSS framework. Enables rapid UI styling without writing custom CSS; reduces bundle size. |
| **React Router 6.24.1** | Client-side routing. Manages navigation between dashboard pages and role-protected routes with lazy loading. |
| **Recharts 2.12.7** | Data visualization library. Renders interactive charts (line, bar, pie) for analytics dashboard showing employee metrics. |
| **Axios 1.7.2** | HTTP client. Sends JWT-authenticated requests to backend; handles interceptors for error handling & token refresh. |
| **Framer Motion 11.3.2** | Animation library. Creates smooth page transitions and button hover effects for better UX. |
| **React Hot Toast 2.4.1** | Toast notifications. Displays success/error alerts without page reload (e.g., "Document uploaded"). |
| **Lucide React 0.400.0** | Icon library. 400+ SVG icons used in UI (navigation, status indicators, dashboard controls). |
| **date-fns 3.6.0** | Date utility library. Formats dates, calculates time differences for meeting schedules & document deadlines. |
| **React Dropzone 14.2.3** | File upload component. Drag-and-drop interface for employees uploading documents (PAN, Aadhaar, etc). |

---

## 🔧 Backend Stack

| Technology | Description & Usage |
|-----------|-------------------|
| **Spring Boot 3.2.3** | Framework. Core REST API server; auto-configures dependencies, embedded Tomcat, JDBC connections. |
| **Java 17+** | Language. Type-safe, compiled language for enterprise reliability; supports records, sealed classes. |
| **Maven 3.8+** | Build tool. Dependency management, project compilation, plugin execution (test, package, deploy). |
| **Spring Security** | Auth framework. Implements JWT token generation/validation, BCrypt password hashing, RBAC permission checks. |
| **Spring Data JPA** | ORM layer. Maps Java objects to database tables; auto-generates CRUD queries; handles transactions. |
| **JWT (JJWT 0.12.5)** | Token library. Creates stateless JWT tokens with 24-hour expiry; signed with secret key for tampering prevention. |
| **H2 Database** | In-memory DB. Zero-install development database; auto-creates schema on startup; data persists in RAM. |
| **PostgreSQL** | Relational DB. Production database option for persistent data storage across server restarts. |
| **Spring Mail** | Email service. Sends automated emails via Gmail SMTP (welcome, risk alerts, doc reminders). |
| **Lombok** | Boilerplate reduction. `@Data`, `@Builder` annotations eliminate getter/setter code; reduces 100 LOC to 5. |
| **Jakarta Validation** | Input validation. `@NotNull`, `@Email`, `@Pattern` annotations validate API requests before processing. |
| **Apache Commons 2.15.1** | Utilities. File handling (upload, delete) for document management system. |

---

## 🤖 AI Service Stack

| Technology | Description & Usage |
|-----------|-------------------|
| **Flask 3.0.3** | Lightweight web framework. Creates REST endpoints (`/predict-risk`, `/analyze-sentiment`, `/chat`) for AI features. |
| **Python 3.9+** | Language. Simple, readable syntax for ML/NLP tasks; rich ecosystem for data science. |
| **TextBlob** | NLP library. Analyzes employee feedback sentiment (polarity, subjectivity); keyword-based fallback if analysis fails. |
| **Requests 2.32.3** | HTTP library. Calls Anthropic Claude API for chatbot responses; retrieves backend employee data. |
| **Flask-CORS 4.0.1** | CORS middleware. Allows frontend (localhost:5173) to call AI service (localhost:5001) without browser blocking. |
| **python-dotenv 1.0.1** | Config management. Loads `ANTHROPIC_API_KEY` from `.env` file; keeps secrets out of code. |
| **Gunicorn 22.0.0** | WSGI server. Production server alternative to Flask's development server; handles multiple concurrent requests. |
| **Anthropic Claude API** | LLM. Powers NexaBot chatbot; generates context-aware responses to employee questions; fallback: keyword matching. |

---

## 📊 Infrastructure & Services

| Technology | Description & Usage |
|-----------|-------------------|
| **Gmail SMTP** | Email service. Sends automated emails from company email accounts to employees (configured with app-specific passwords). |
| **localhost:5173** | Frontend port. React Vite dev server; live reload on code changes. |
| **localhost:8080** | Backend port. Spring Boot API server; H2 console accessible at `/h2-console`. |
| **localhost:5001** | AI port. Flask microservice; receives prediction/sentiment/chat requests from backend. |

---

## 📋 Methodology

### **1. Architecture Pattern: Microservices**
NexaWorks uses three decoupled services communicating via REST APIs. Frontend calls backend for user data/documents; backend calls AI service for predictions/sentiment. Allows independent scaling: if sentiment analysis gets slow, only Flask scales up, not entire backend.

**Trade-off**: More complex than monolith (3 servers to start, debug), but enables reusability (AI service usable by other apps).

---

### **2. Authentication: JWT (Stateless)**
Instead of server-side sessions, backend issues signed JWT tokens. Frontend stores token in `localStorage`, sends it in `Authorization` header for every request. Backend validates signature without database lookup (fast).

**Why JWT?** Stateless = no session database needed. Scales easily across multiple backend instances. Token carries user role, so authorization checks don't need database calls.

---

### **3. Database Strategy: H2 (Dev) + PostgreSQL (Prod)**
Development uses H2 (in-memory, zero install). Enables instant startup, automatic schema generation from JPA `@Entity` classes, zero configuration.

Production uses PostgreSQL (persistent, multi-user, transactional). Migration is simple: H2 and PostgreSQL share same JPA code; only connection URL changes.

**Rationale**: Dev environment is frictionless. Prod environment is enterprise-grade.

---

### **4. Email Automation: Trigger-Based**
Scheduler runs every 6 hours checking for:
- **Risk alerts**: If employee risk > 65, send email
- **Doc reminders**: If documents incomplete after 48 hours, send reminder
- **Engagement alerts**: If login frequency drops, notify HR

Flask processes 50 employees in bulk, computing risk scores in parallel. Results trigger email batch sends via Gmail SMTP.

**Problem solved**: Manual HR workflow (checking each employee, sending emails) automated; HR can focus on interventions.

---

### **5. AI Model: Weighted Scoring**
Risk prediction combines 5 metrics:
- Engagement score (30%)
- Task completion (25%)
- Login frequency (20%)
- Sentiment analysis (15%)
- Document completeness (10%)

Formula: `Score = 0.3×eng + 0.25×task + 0.20×login + 0.15×sentiment + 0.10×docs`

**Why weights?** Different metrics have different predictive power. Task completion (early indicator of disengagement) gets 25%, while documents (formality) gets only 10%.

**Limitation**: Weights are hardcoded; should be tuned on historical attrition data (A/B testing).

---

### **6. Sentiment Analysis: Keyword + NLP**
Primary: TextBlob NLP library (pre-trained model). If TextBlob fails (offline, missing data), fallback to keyword matching:
- Negative keywords: "terrible", "awful", "frustrated", "angry"
- Positive keywords: "excellent", "amazing", "helpful", "loved"
- Score = (positive count - negative count) / total

Outputs polarity (-1 to +1), subjectivity (0 to 1), label ("Positive"/"Negative"), emoji.

**Why dual approach?** TextBlob is accurate but can fail. Keywords are simple, reliable backup.

---

### **7. Role-Based Access Control (RBAC)**
Three roles with distinct permissions:
- **Employee**: View own dashboard, upload documents, submit feedback
- **Manager**: View team members, schedule 1-on-1s, track progress
- **HR**: Verify documents, view analytics, send risk alerts, schedule group meetings

Enforced at two levels:
- **Frontend**: Routes protected; unauthorized roles get redirected to login
- **Backend**: `@PreAuthorize` annotations on controller methods; token role checked server-side

---

### **8. Data Seeding: 50 Indian Employees**
Application starts with pre-loaded data: 50 Indian employees (realistic Indian names), managers, HR staff, test documents, feedback entries.

**Why pre-seeded?** Showcases functionality instantly. No need for manual user creation. Enables demos, testing, analytics exploration without configuration.

**Trade-off**: Real production needs user self-service registration + email verification.

