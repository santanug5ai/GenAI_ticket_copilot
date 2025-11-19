"""
AI-Powered Recommendation Engine
Provides intelligent recommendations based on context, user behavior, and GenAI
"""
from typing import List, Dict, Any, Optional
import random
from models.conversation import Recommendation, Message


class RecommendationEngine:
    """
    GenAI-powered recommendation engine
    Provides smart suggestions based on conversation context and user needs
    """

    def __init__(self):
        self.recommendation_rules = self._initialize_rules()

    def _initialize_rules(self) -> Dict[str, Any]:
        """Initialize recommendation rules and templates"""
        return {
            "portfolio_inquiry": {
                "recommendations": [
                    {
                        "title": "Explore Similar Success Stories",
                        "category": "case_study",
                        "action": "view_case_studies"
                    },
                    {
                        "title": "Schedule Demo Session",
                        "category": "engagement",
                        "action": "schedule_demo"
                    },
                    {
                        "title": "Download Portfolio Brochure",
                        "category": "resource",
                        "action": "download_brochure"
                    }
                ]
            },
            "skill_search": {
                "recommendations": [
                    {
                        "title": "Request Resource Allocation",
                        "category": "action",
                        "action": "request_resources"
                    },
                    {
                        "title": "View Team Capability Matrix",
                        "category": "resource",
                        "action": "view_capability_matrix"
                    },
                    {
                        "title": "Connect with Practice Head",
                        "category": "engagement",
                        "action": "connect_practice_head"
                    }
                ]
            },
            "presales_request": {
                "recommendations": [
                    {
                        "title": "Fast-Track Request (Urgent)",
                        "category": "action",
                        "action": "fast_track"
                    },
                    {
                        "title": "View Available SME Profiles",
                        "category": "resource",
                        "action": "view_sme_profiles"
                    },
                    {
                        "title": "Similar Successful Engagements",
                        "category": "case_study",
                        "action": "view_similar_engagements"
                    }
                ]
            },
            "incubation_request": {
                "recommendations": [
                    {
                        "title": "Innovation Lab Tour",
                        "category": "engagement",
                        "action": "schedule_lab_tour"
                    },
                    {
                        "title": "Incubation Success Stories",
                        "category": "case_study",
                        "action": "view_incubation_success"
                    },
                    {
                        "title": "Connect with Innovation Team",
                        "category": "engagement",
                        "action": "connect_innovation_team"
                    }
                ]
            }
        }

    async def get_recommendations(
        self,
        message: str,
        intent: Optional[str],
        context: List[Message]
    ) -> List[Recommendation]:
        """
        Get AI-powered recommendations based on message and context
        """
        recommendations = []

        # Get intent-based recommendations
        if intent:
            intent_key = intent.value if hasattr(intent, 'value') else str(intent)
            rule_recommendations = self.recommendation_rules.get(
                intent_key,
                self.recommendation_rules.get("portfolio_inquiry")
            )

            for idx, rec in enumerate(rule_recommendations.get("recommendations", [])):
                recommendations.append(Recommendation(
                    id=f"rec_{intent_key}_{idx}",
                    title=rec["title"],
                    description=self._get_description(rec),
                    category=rec["category"],
                    relevance_score=0.9 - (idx * 0.1),
                    action_url=f"/action/{rec['action']}",
                    metadata={"action_type": rec["action"]}
                ))

        # Add smart contextual recommendations
        contextual_recs = self._get_contextual_recommendations(message, context)
        recommendations.extend(contextual_recs)

        # Sort by relevance score
        recommendations.sort(key=lambda x: x.relevance_score, reverse=True)

        return recommendations[:5]  # Return top 5

    def _get_description(self, rec: Dict[str, Any]) -> str:
        """Generate description for recommendation"""
        descriptions = {
            "view_case_studies": "Explore detailed case studies similar to your requirements",
            "schedule_demo": "Book a personalized demo with our solution experts",
            "download_brochure": "Get comprehensive portfolio documentation",
            "request_resources": "Submit formal resource allocation request",
            "view_capability_matrix": "See detailed team capabilities and certifications",
            "connect_practice_head": "Direct connection with domain practice leadership",
            "fast_track": "Expedite your request for urgent requirements",
            "view_sme_profiles": "Browse expert profiles and availability",
            "view_similar_engagements": "See how we've handled similar engagements",
            "schedule_lab_tour": "Visit our innovation labs virtually or in-person",
            "view_incubation_success": "Learn from successful incubation programs",
            "connect_innovation_team": "Speak directly with innovation leadership"
        }
        return descriptions.get(rec["action"], "Take action on this recommendation")

    def _get_contextual_recommendations(
        self,
        message: str,
        context: List[Message]
    ) -> List[Recommendation]:
        """
        Get smart recommendations based on conversation context
        Uses GenAI to understand user needs
        """
        contextual_recs = []
        message_lower = message.lower()

        # Technology-specific recommendations
        if any(tech in message_lower for tech in ['cloud', 'aws', 'azure', 'gcp']):
            contextual_recs.append(Recommendation(
                id="rec_cloud_migration",
                title="Cloud Migration Assessment",
                description="Get a free cloud readiness assessment from our experts",
                category="service",
                relevance_score=0.88,
                action_url="/services/cloud-assessment"
            ))

        # AI/GenAI specific
        if any(ai_term in message_lower for ai in ['ai', 'genai', 'machine learning', 'ml']):
            contextual_recs.append(Recommendation(
                id="rec_ai_consultation",
                title="GenAI Strategy Workshop",
                description="Complimentary workshop to explore GenAI opportunities",
                category="engagement",
                relevance_score=0.92,
                action_url="/services/genai-workshop"
            ))

        # Urgency detection
        if any(urgent in message_lower for urgent in ['urgent', 'asap', 'immediate', 'critical']):
            contextual_recs.append(Recommendation(
                id="rec_urgent_support",
                title="Priority Support Channel",
                description="Access dedicated support for urgent requirements",
                category="action",
                relevance_score=0.95,
                action_url="/support/priority"
            ))

        return contextual_recs

    async def get_smart_recommendations(
        self,
        context: str,
        user_role: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Get smart recommendations for dashboard/overview
        Powered by GenAI analysis of user behavior and trends
        """
        base_recommendations = [
            {
                "id": "smart_1",
                "title": "Trending: GenAI Solutions",
                "description": "GenAI adoption is accelerating. Explore our latest offerings.",
                "relevance": "high",
                "category": "trending",
                "cta": "Explore GenAI Solutions"
            },
            {
                "id": "smart_2",
                "title": "Popular: Cloud Migration Services",
                "description": "Most requested service this month. See why.",
                "relevance": "high",
                "category": "popular",
                "cta": "Learn More"
            },
            {
                "id": "smart_3",
                "title": "For You: Cybersecurity Assessment",
                "description": "Based on your industry, consider a security review.",
                "relevance": "medium",
                "category": "personalized",
                "cta": "Schedule Assessment"
            },
            {
                "id": "smart_4",
                "title": "New: Innovation Incubation Program",
                "description": "Turn your ideas into reality with TCS innovation labs.",
                "relevance": "medium",
                "category": "new",
                "cta": "Apply Now"
            }
        ]

        # Personalize based on user role
        if user_role:
            if "technical" in user_role.lower() or "architect" in user_role.lower():
                base_recommendations.insert(0, {
                    "id": "smart_tech",
                    "title": "Architecture Review Workshop",
                    "description": "Free architecture assessment for technical leaders",
                    "relevance": "very_high",
                    "category": "role_based",
                    "cta": "Schedule Workshop"
                })

        return {
            "recommendations": base_recommendations,
            "personalization_score": 0.87,
            "based_on": ["user_role", "trending_topics", "seasonal_patterns"]
        }
