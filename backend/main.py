"""
TCS Digital Portal - Conversational UI Backend
FastAPI application with AI/GenAI capabilities for RFP service requests
"""
from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
import json
import uuid

from services.ai_engine import AIConversationEngine
from services.tcs_knowledge_base import TCSKnowledgeBase
from services.recommendation_engine import RecommendationEngine
from models.conversation import ConversationRequest, ConversationResponse, Message

app = FastAPI(
    title="TCS Digital Portal API",
    description="Conversational UI for BUY service requests with AI-powered recommendations",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
ai_engine = AIConversationEngine()
tcs_kb = TCSKnowledgeBase()
recommendation_engine = RecommendationEngine()

# In-memory conversation storage (use Redis in production)
active_conversations: Dict[str, List[Message]] = {}


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "service": "TCS Digital Portal - Conversational UI",
        "status": "active",
        "version": "1.0.0",
        "capabilities": [
            "Portfolio Information",
            "Skill Management",
            "Certification Tracking",
            "Pre-sales Engagement",
            "Incubation Requests",
            "Project Status & Reports"
        ]
    }


@app.post("/api/conversation", response_model=ConversationResponse)
async def handle_conversation(request: ConversationRequest):
    """
    Main conversational endpoint - handles user messages and returns AI responses
    """
    try:
        # Get or create conversation history
        conversation_id = request.conversation_id or str(uuid.uuid4())
        if conversation_id not in active_conversations:
            active_conversations[conversation_id] = []

        # Add user message to history
        user_message = Message(
            role="user",
            content=request.message,
            timestamp=datetime.utcnow()
        )
        active_conversations[conversation_id].append(user_message)

        # Get conversation context
        context = active_conversations[conversation_id]

        # Process with AI engine
        ai_response = await ai_engine.process_message(
            message=request.message,
            context=context,
            user_profile=request.user_profile
        )

        # Get AI recommendations
        recommendations = await recommendation_engine.get_recommendations(
            message=request.message,
            intent=ai_response.get("intent"),
            context=context
        )

        # Get relevant TCS knowledge
        knowledge_items = tcs_kb.get_relevant_knowledge(
            intent=ai_response.get("intent"),
            entities=ai_response.get("entities", {})
        )

        # Create assistant response
        assistant_message = Message(
            role="assistant",
            content=ai_response.get("response"),
            timestamp=datetime.utcnow(),
            metadata={
                "intent": ai_response.get("intent"),
                "confidence": ai_response.get("confidence"),
                "entities": ai_response.get("entities")
            }
        )
        active_conversations[conversation_id].append(assistant_message)

        return ConversationResponse(
            conversation_id=conversation_id,
            message=ai_response.get("response"),
            intent=ai_response.get("intent"),
            confidence=ai_response.get("confidence"),
            recommendations=recommendations,
            knowledge_items=knowledge_items,
            suggested_actions=ai_response.get("suggested_actions", []),
            requires_input=ai_response.get("requires_input", False)
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing conversation: {str(e)}")


@app.get("/api/portfolio")
async def get_portfolio(category: Optional[str] = None, search: Optional[str] = None):
    """Get TCS portfolio information with use cases and case studies"""
    return tcs_kb.get_portfolio(category=category, search=search)


@app.get("/api/skills")
async def get_skills(domain: Optional[str] = None, level: Optional[str] = None):
    """Get TCS skill details and expertise areas"""
    return tcs_kb.get_skills(domain=domain, level=level)


@app.get("/api/certifications")
async def get_certifications(technology: Optional[str] = None):
    """Get TCS certification details and accreditations"""
    return tcs_kb.get_certifications(technology=technology)


@app.post("/api/presales-request")
async def create_presales_request(request: Dict[str, Any]):
    """Submit request for pre-sales engagement (SMEs/Consultants/Professionals)"""
    request_id = str(uuid.uuid4())
    # In production, save to database
    return {
        "request_id": request_id,
        "status": "submitted",
        "message": "Pre-sales engagement request submitted successfully",
        "estimated_response_time": "24-48 hours",
        "next_steps": [
            "TCS SME team will review your request",
            "You'll receive a confirmation email",
            "Expert will be assigned within 48 hours"
        ]
    }


@app.post("/api/incubation-request")
async def create_incubation_request(request: Dict[str, Any]):
    """Submit request for incubation program"""
    request_id = str(uuid.uuid4())
    return {
        "request_id": request_id,
        "status": "submitted",
        "incubation_track": request.get("track", "innovation"),
        "message": "Incubation request submitted successfully",
        "next_steps": [
            "Innovation team will assess the proposal",
            "Feasibility analysis will be conducted",
            "You'll receive feedback within 1 week"
        ]
    }


@app.get("/api/incubation-status/{request_id}")
async def get_incubation_status(request_id: str):
    """Get status of incubation request"""
    # In production, fetch from database
    return {
        "request_id": request_id,
        "status": "under_review",
        "stage": "feasibility_analysis",
        "progress": 45,
        "last_updated": datetime.utcnow().isoformat(),
        "timeline": {
            "submitted": "2025-01-15",
            "under_review": "2025-01-16",
            "estimated_decision": "2025-01-25"
        }
    }


@app.get("/api/projects")
async def get_projects(status: Optional[str] = None, client: Optional[str] = None):
    """Get status of different projects and reports"""
    return tcs_kb.get_projects(status=status, client=client)


@app.get("/api/recommendations/smart")
async def get_smart_recommendations(context: str, user_role: Optional[str] = None):
    """Get AI-powered smart recommendations based on context"""
    recommendations = await recommendation_engine.get_smart_recommendations(
        context=context,
        user_role=user_role
    )
    return recommendations


@app.websocket("/ws/chat/{conversation_id}")
async def websocket_endpoint(websocket: WebSocket, conversation_id: str):
    """WebSocket endpoint for real-time conversational UI"""
    await websocket.accept()
    try:
        while True:
            # Receive message from client
            data = await websocket.receive_text()
            message_data = json.loads(data)

            # Process with AI engine
            response = await ai_engine.process_message(
                message=message_data.get("message"),
                context=active_conversations.get(conversation_id, []),
                user_profile=message_data.get("user_profile")
            )

            # Send response back
            await websocket.send_json(response)

    except WebSocketDisconnect:
        print(f"WebSocket disconnected for conversation: {conversation_id}")


@app.get("/api/analytics/conversation-insights")
async def get_conversation_insights():
    """Get analytics and insights from conversations (AI-powered)"""
    return {
        "total_conversations": len(active_conversations),
        "top_intents": [
            {"intent": "portfolio_inquiry", "count": 45, "trend": "up"},
            {"intent": "skill_search", "count": 38, "trend": "stable"},
            {"intent": "presales_request", "count": 29, "trend": "up"}
        ],
        "user_satisfaction": 4.6,
        "avg_resolution_time": "3.5 minutes",
        "ai_confidence_avg": 0.89
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
