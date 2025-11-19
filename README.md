# TCS Digital Portal - AI-Powered Conversational UI

> **Robust Conversational UI for BUY Service Requests with AI/GenAI Recommendations**

A comprehensive digital platform built for **Tata Consultancy Services (TCS)** to streamline service requests through an intelligent conversational interface with AI-powered recommendations.

![TCS Digital Portal](https://img.shields.io/badge/TCS-Digital_Portal-0033A0?style=for-the-badge&logo=tata&logoColor=white)
![AI Powered](https://img.shields.io/badge/AI-Powered-764ba2?style=for-the-badge&logo=openai&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

---

## 🎯 Overview

The TCS Digital Portal is an enterprise-grade conversational UI platform that delivers services through a digital workflow for all BUY service requests, ensuring minimal manual intervention. Built specifically for **RFP requirements**, it provides seamless engagement via a comprehensive digital interface.

### 🌟 Key Features

#### 📊 **Portfolio Information**
- **500+ Use Cases & Case Studies** across 46 countries
- Industry-specific solutions (Banking, Healthcare, Retail, Manufacturing, etc.)
- Digital transformation success stories
- Technology showcase and solution demonstrations

#### 💼 **Skills & Expertise Management**
- **15,000+ Certified Professionals** across domains
- Real-time skill availability tracking
- Multi-domain expertise (Cloud, AI/ML, Full-Stack, Data Engineering, Cybersecurity, DevOps)
- Capability matrix and skill matching

#### 🏆 **Certifications & Accreditations**
- Cloud Partner certifications (AWS, Azure, GCP)
- Process certifications (CMMI Level 5, ISO 27001, ISO 9001)
- Industry-specific compliance (PCI-DSS, HIPAA, SOC 2)
- Technology platform partnerships (Salesforce, SAP, ServiceNow)

#### 👥 **Pre-sales Engagement**
- Request SMEs, Consultants, and Professionals
- Fast-track urgent requests
- Expert profile browsing and matching
- Automated assignment and tracking

#### 🚀 **Incubation Requests**
- Innovation lab access
- Proof of Concept (POC) development
- Idea validation and feasibility analysis
- Prototyping and scaling support

#### 📈 **Project Status & Reporting**
- Real-time project tracking
- Performance metrics and KPIs
- Status reports and dashboards
- Milestone and deliverable tracking

#### 🤖 **AI/GenAI Recommendations**
- Context-aware intelligent suggestions
- Smart recommendations based on conversation
- Personalized insights using GenAI
- Trend analysis and predictive recommendations

---

## 🏗️ Architecture

### Technology Stack

#### **Frontend**
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Custom CSS with TCS branding
- **UI Components**: Custom conversational components
- **Markdown**: React-Markdown for rich content

#### **Backend**
- **Framework**: FastAPI (Python 3.10+)
- **API**: RESTful + WebSocket support
- **AI/GenAI**: Ready for OpenAI, Azure OpenAI, or Anthropic integration
- **Data Models**: Pydantic for validation
- **Architecture**: Modular service-based design

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐ │
│  │ Conversational│  │  Dashboard   │  │  Recommendation Panel │ │
│  │   Interface  │  │   View       │  │   (AI-Powered)        │ │
│  └──────────────┘  └──────────────┘  └───────────────────────┘ │
└───────────────────────┬─────────────────────────────────────────┘
                        │ REST API / WebSocket
┌───────────────────────▼─────────────────────────────────────────┐
│                      Backend (FastAPI)                           │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐ │
│  │  AI Engine   │  │TCS Knowledge │  │  Recommendation       │ │
│  │  (GenAI)     │  │    Base      │  │    Engine             │ │
│  └──────────────┘  └──────────────┘  └───────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │         Conversation Flow Handlers & APIs                  │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: 18.x or higher
- **Python**: 3.10 or higher
- **npm** or **yarn**
- **pip** and **venv**

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/santanug5ai/GenAI_ticket_copilot.git
cd GenAI_ticket_copilot
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your configuration

# Run the backend server
python main.py
# Or with uvicorn
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`

#### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev
```

Frontend will be available at: `http://localhost:3000`

---

## 📖 Usage

### Starting the Application

1. **Start Backend** (Terminal 1):
```bash
cd backend
source venv/bin/activate
python main.py
```

2. **Start Frontend** (Terminal 2):
```bash
cd frontend
npm run dev
```

3. **Access the Application**:
   - Open your browser: `http://localhost:3000`
   - Backend API docs: `http://localhost:8000/docs`

### Using the Conversational UI

1. **Quick Actions**: Click on predefined action cards for common tasks
2. **Natural Language**: Type questions or requests in natural language
3. **AI Recommendations**: View AI-powered suggestions in the side panel
4. **Dashboard**: Switch to dashboard view for comprehensive analytics

#### Example Queries

```
- "Show me TCS AI/ML case studies"
- "I need Azure certified developers for a 6-month project"
- "What certifications does TCS have for cloud platforms?"
- "Submit a pre-sales request for blockchain expertise"
- "I want to start an innovation incubation project"
- "Show me project status for my banking client"
```

---

## 🔌 API Endpoints

### Conversation API

```http
POST /api/conversation
Content-Type: application/json

{
  "message": "Show me TCS portfolio",
  "conversation_id": "optional-id",
  "user_profile": {
    "name": "User Name",
    "role": "Business Analyst"
  }
}
```

### Portfolio API

```http
GET /api/portfolio?category=AI&search=banking
```

### Skills API

```http
GET /api/skills?domain=Cloud&level=Advanced
```

### Pre-sales Request

```http
POST /api/presales-request
Content-Type: application/json

{
  "domain": "Cloud Architecture",
  "engagement_type": "POC",
  "timeline": "2 weeks",
  "duration": "1 month"
}
```

**Full API Documentation**: Visit `http://localhost:8000/docs` when backend is running

---

## 🎨 TCS Branding & Customization

The application is fully customized with TCS branding:

- **Colors**: TCS Blue (#0033A0) as primary brand color
- **Typography**: Professional sans-serif fonts
- **Logo**: TCS logo and branding elements
- **Themes**: Light theme with TCS color palette

To customize:
1. Edit `frontend/src/App.css` for global styles
2. Modify color variables in CSS files
3. Update component-specific styles in respective CSS files

---

## 🤖 AI/GenAI Integration

### Supported AI Providers

The platform is designed to integrate with:

1. **OpenAI GPT** (GPT-4, GPT-3.5)
2. **Azure OpenAI**
3. **Anthropic Claude**
4. **LangChain** for orchestration

### Configuring AI Integration

1. **Uncomment AI dependencies** in `backend/requirements.txt`:
```python
openai==1.10.0              # For OpenAI
# anthropic==0.8.0          # For Claude
# langchain==0.1.0          # For LangChain
```

2. **Add API keys** to `backend/.env`:
```bash
OPENAI_API_KEY="your-api-key"
OPENAI_MODEL="gpt-4"
```

3. **Implement LLM calls** in `backend/services/ai_engine.py`:
```python
import openai

async def call_llm_api(prompt: str, context: List[Message]) -> str:
    response = await openai.ChatCompletion.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content
```

---

## 📊 Features Breakdown

### Conversational Interface

- **Natural Language Understanding**: AI-powered intent detection
- **Multi-turn Conversations**: Context-aware dialogue management
- **Rich Responses**: Markdown support for formatted content
- **Quick Actions**: Suggested next steps and action buttons
- **Real-time Typing Indicators**: Visual feedback during processing

### Recommendation Engine

- **Context-Aware**: Based on conversation history
- **Personalized**: User role and preferences considered
- **Multi-dimensional**: Category, relevance score, and trending analysis
- **Actionable**: Direct links to take action

### Dashboard Analytics

- **Real-time Metrics**: Active projects, resources, satisfaction
- **Portfolio Showcase**: Featured case studies and success stories
- **Project Tracking**: Progress monitoring and milestone tracking
- **Smart Insights**: AI-powered trend analysis

---

## 🔒 Security

- **CORS**: Configured for secure cross-origin requests
- **Environment Variables**: Sensitive data in .env files
- **Input Validation**: Pydantic models for data validation
- **Rate Limiting**: API rate limiting support (configurable)
- **Authentication Ready**: Structure supports JWT/OAuth integration

---

## 🧪 Testing

### Backend Tests

```bash
cd backend
pytest
pytest --cov=. --cov-report=html
```

### Frontend Tests

```bash
cd frontend
npm run test
npm run test:coverage
```

---

## 📦 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for comprehensive deployment guide including:
- Cloud deployment (AWS, Azure, GCP)
- Docker deployment
- Kubernetes deployment
- Security configuration
- Monitoring & logging
- CI/CD pipelines

---

## 🤝 Contributing

This is a TCS internal project. For contributions:

1. Create a feature branch
2. Make your changes
3. Submit a pull request
4. Ensure all tests pass

---

## 📄 License

Proprietary - © 2025 Tata Consultancy Services Limited. All rights reserved.

---

## 📞 Support

For support and queries:

- **Internal Support**: Contact TCS Digital Transformation Team
- **Email**: digital-portal@tcs.com
- **Documentation**: See `/docs` folder for detailed guides

---

## 🎯 Roadmap

### Phase 1 (Current) ✅
- ✅ Conversational UI implementation
- ✅ Portfolio, Skills, Certifications modules
- ✅ Pre-sales and Incubation request handling
- ✅ AI recommendation engine
- ✅ Dashboard and analytics

### Phase 2 (Planned)
- 🔄 Real LLM integration (OpenAI/Azure OpenAI)
- 🔄 Database integration (PostgreSQL)
- 🔄 User authentication (SSO/OAuth)
- 🔄 Advanced analytics and reporting
- 🔄 Mobile responsive enhancements

### Phase 3 (Future)
- 📋 Multi-language support
- 📋 Voice interface integration
- 📋 Advanced AI agents
- 📋 Workflow automation
- 📋 Integration with TCS internal systems

---

## 🏆 Built for TCS

This platform showcases TCS's capabilities in:
- **Digital Transformation**
- **AI/GenAI Solutions**
- **Modern Web Development**
- **Enterprise Architecture**
- **User Experience Design**

**Developed with ❤️ for Tata Consultancy Services**