"""
Data models for conversational UI
"""
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum


class MessageRole(str, Enum):
    USER = "user"
    ASSISTANT = "assistant"
    SYSTEM = "system"


class Intent(str, Enum):
    PORTFOLIO_INQUIRY = "portfolio_inquiry"
    SKILL_SEARCH = "skill_search"
    CERTIFICATION_QUERY = "certification_query"
    PRESALES_REQUEST = "presales_request"
    INCUBATION_REQUEST = "incubation_request"
    PROJECT_STATUS = "project_status"
    GENERAL_INQUIRY = "general_inquiry"
    RECOMMENDATION_REQUEST = "recommendation_request"


class UserProfile(BaseModel):
    user_id: Optional[str] = None
    name: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None
    department: Optional[str] = None
    preferences: Dict[str, Any] = Field(default_factory=dict)


class Message(BaseModel):
    role: MessageRole
    content: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    metadata: Dict[str, Any] = Field(default_factory=dict)


class ConversationRequest(BaseModel):
    message: str = Field(..., description="User's message")
    conversation_id: Optional[str] = Field(None, description="Conversation ID for context")
    user_profile: Optional[UserProfile] = None
    context: Dict[str, Any] = Field(default_factory=dict)


class Recommendation(BaseModel):
    id: str
    title: str
    description: str
    category: str
    relevance_score: float
    action_url: Optional[str] = None
    metadata: Dict[str, Any] = Field(default_factory=dict)


class KnowledgeItem(BaseModel):
    id: str
    title: str
    content: str
    category: str
    tags: List[str] = Field(default_factory=list)
    relevance_score: float


class ConversationResponse(BaseModel):
    conversation_id: str
    message: str
    intent: Optional[Intent] = None
    confidence: float = Field(0.0, ge=0.0, le=1.0)
    recommendations: List[Recommendation] = Field(default_factory=list)
    knowledge_items: List[KnowledgeItem] = Field(default_factory=list)
    suggested_actions: List[str] = Field(default_factory=list)
    requires_input: bool = False
    metadata: Dict[str, Any] = Field(default_factory=dict)
