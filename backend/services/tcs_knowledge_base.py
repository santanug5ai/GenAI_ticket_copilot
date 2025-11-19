"""
TCS Knowledge Base - Contextualized TCS information
Contains portfolio, skills, certifications, and organizational data
"""
from typing import List, Dict, Any, Optional
from models.conversation import KnowledgeItem


class TCSKnowledgeBase:
    """
    Comprehensive TCS knowledge repository
    In production, this would connect to actual databases/APIs
    """

    def __init__(self):
        self.portfolio_data = self._initialize_portfolio()
        self.skills_data = self._initialize_skills()
        self.certifications_data = self._initialize_certifications()
        self.projects_data = self._initialize_projects()

    def _initialize_portfolio(self) -> List[Dict[str, Any]]:
        """Initialize TCS portfolio with use cases and case studies"""
        return [
            {
                "id": "p001",
                "title": "Cloud Transformation for Global Bank",
                "industry": "Banking & Financial Services",
                "description": "End-to-end cloud migration for a Fortune 500 bank, migrating 500+ applications to Azure",
                "technologies": ["Azure", "Kubernetes", "DevOps", "AI/ML"],
                "outcomes": [
                    "40% reduction in infrastructure costs",
                    "99.99% uptime achieved",
                    "70% faster deployment cycles"
                ],
                "case_study_url": "/case-studies/cloud-banking-transformation",
                "category": "Digital Transformation"
            },
            {
                "id": "p002",
                "title": "AI-Powered Healthcare Platform",
                "industry": "Healthcare",
                "description": "Built an AI/GenAI platform for patient diagnosis and treatment recommendations",
                "technologies": ["Python", "TensorFlow", "AWS", "GenAI", "NLP"],
                "outcomes": [
                    "85% accuracy in diagnosis prediction",
                    "50% reduction in patient wait times",
                    "Serves 2M+ patients annually"
                ],
                "case_study_url": "/case-studies/ai-healthcare-platform",
                "category": "AI/ML Solutions"
            },
            {
                "id": "p003",
                "title": "Retail Omnichannel Experience",
                "industry": "Retail",
                "description": "Unified commerce platform integrating online and offline customer experiences",
                "technologies": ["SAP Commerce", "React", "Node.js", "MongoDB"],
                "outcomes": [
                    "200% increase in online sales",
                    "Unified customer view across 500+ stores",
                    "Real-time inventory synchronization"
                ],
                "case_study_url": "/case-studies/retail-omnichannel",
                "category": "Customer Experience"
            },
            {
                "id": "p004",
                "title": "IoT Manufacturing Optimization",
                "industry": "Manufacturing",
                "description": "IoT-enabled smart factory with predictive maintenance and real-time monitoring",
                "technologies": ["IoT", "Azure IoT Hub", "Power BI", "Machine Learning"],
                "outcomes": [
                    "30% reduction in downtime",
                    "25% increase in production efficiency",
                    "Real-time insights across 15 factories"
                ],
                "case_study_url": "/case-studies/iot-manufacturing",
                "category": "IoT & Industry 4.0"
            },
            {
                "id": "p005",
                "title": "Blockchain Supply Chain Solution",
                "industry": "Logistics",
                "description": "Blockchain-based supply chain transparency and traceability platform",
                "technologies": ["Hyperledger Fabric", "Smart Contracts", "Cloud"],
                "outcomes": [
                    "Complete supply chain visibility",
                    "50% reduction in fraud cases",
                    "Tracks 10M+ shipments annually"
                ],
                "case_study_url": "/case-studies/blockchain-supply-chain",
                "category": "Blockchain Solutions"
            }
        ]

    def _initialize_skills(self) -> List[Dict[str, Any]]:
        """Initialize TCS skills and expertise catalog"""
        return [
            {
                "id": "s001",
                "domain": "Cloud Computing",
                "skills": [
                    {"name": "AWS", "level": "Advanced", "certified_count": 2500},
                    {"name": "Azure", "level": "Advanced", "certified_count": 3200},
                    {"name": "GCP", "level": "Advanced", "certified_count": 1800},
                    {"name": "Cloud Architecture", "level": "Expert", "certified_count": 1500}
                ],
                "description": "World-class cloud expertise across all major platforms"
            },
            {
                "id": "s002",
                "domain": "AI & Machine Learning",
                "skills": [
                    {"name": "GenAI/LLM", "level": "Advanced", "certified_count": 800},
                    {"name": "Machine Learning", "level": "Expert", "certified_count": 2000},
                    {"name": "Computer Vision", "level": "Advanced", "certified_count": 600},
                    {"name": "NLP", "level": "Advanced", "certified_count": 900}
                ],
                "description": "Cutting-edge AI/GenAI capabilities with proven track record"
            },
            {
                "id": "s003",
                "domain": "Full-Stack Development",
                "skills": [
                    {"name": "React/Angular/Vue", "level": "Expert", "certified_count": 5000},
                    {"name": "Node.js", "level": "Advanced", "certified_count": 3500},
                    {"name": "Python", "level": "Expert", "certified_count": 4000},
                    {"name": "Java/Spring", "level": "Expert", "certified_count": 6000}
                ],
                "description": "Comprehensive full-stack development across modern frameworks"
            },
            {
                "id": "s004",
                "domain": "Data Engineering",
                "skills": [
                    {"name": "Apache Spark", "level": "Advanced", "certified_count": 1200},
                    {"name": "Snowflake", "level": "Advanced", "certified_count": 800},
                    {"name": "Data Warehousing", "level": "Expert", "certified_count": 2500},
                    {"name": "ETL/ELT", "level": "Expert", "certified_count": 3000}
                ],
                "description": "Enterprise-grade data engineering and analytics"
            },
            {
                "id": "s005",
                "domain": "Cybersecurity",
                "skills": [
                    {"name": "Security Architecture", "level": "Expert", "certified_count": 1000},
                    {"name": "Penetration Testing", "level": "Advanced", "certified_count": 500},
                    {"name": "Zero Trust", "level": "Advanced", "certified_count": 400},
                    {"name": "SIEM/SOC", "level": "Advanced", "certified_count": 600}
                ],
                "description": "Comprehensive cybersecurity services and expertise"
            },
            {
                "id": "s006",
                "domain": "DevOps & SRE",
                "skills": [
                    {"name": "Kubernetes", "level": "Expert", "certified_count": 2000},
                    {"name": "CI/CD", "level": "Expert", "certified_count": 3500},
                    {"name": "Infrastructure as Code", "level": "Advanced", "certified_count": 1800},
                    {"name": "Site Reliability", "level": "Advanced", "certified_count": 900}
                ],
                "description": "Modern DevOps and SRE practices at scale"
            }
        ]

    def _initialize_certifications(self) -> List[Dict[str, Any]]:
        """Initialize TCS certifications and accreditations"""
        return [
            {
                "id": "c001",
                "category": "Cloud Certifications",
                "certifications": [
                    {
                        "name": "AWS Partner - Advanced Tier",
                        "count": 2500,
                        "specializations": ["Migration", "Security", "Data Analytics", "ML"]
                    },
                    {
                        "name": "Microsoft Azure Gold Partner",
                        "count": 3200,
                        "specializations": ["Cloud Platform", "DevOps", "AI"]
                    },
                    {
                        "name": "Google Cloud Partner - Premier",
                        "count": 1800,
                        "specializations": ["Infrastructure", "Data Analytics", "ML/AI"]
                    }
                ]
            },
            {
                "id": "c002",
                "category": "Process & Quality",
                "certifications": [
                    {
                        "name": "CMMI Level 5",
                        "description": "Highest maturity level in software development",
                        "scope": "Global"
                    },
                    {
                        "name": "ISO 9001:2015",
                        "description": "Quality Management Systems",
                        "scope": "All delivery centers"
                    },
                    {
                        "name": "ISO 27001:2013",
                        "description": "Information Security Management",
                        "scope": "Global"
                    },
                    {
                        "name": "ISO 27017:2015",
                        "description": "Cloud Security",
                        "scope": "Cloud services"
                    }
                ]
            },
            {
                "id": "c003",
                "category": "Industry Specific",
                "certifications": [
                    {
                        "name": "PCI-DSS",
                        "description": "Payment Card Industry Data Security",
                        "industry": "Financial Services"
                    },
                    {
                        "name": "HIPAA Compliance",
                        "description": "Healthcare data protection",
                        "industry": "Healthcare"
                    },
                    {
                        "name": "SOC 2 Type II",
                        "description": "Service Organization Controls",
                        "scope": "Security, Availability, Confidentiality"
                    }
                ]
            },
            {
                "id": "c004",
                "category": "Technology Platforms",
                "certifications": [
                    {
                        "name": "Salesforce Platinum Partner",
                        "count": 1200,
                        "specializations": ["Sales Cloud", "Service Cloud", "Marketing Cloud"]
                    },
                    {
                        "name": "SAP Gold Partner",
                        "count": 2000,
                        "specializations": ["S/4HANA", "BTP", "SuccessFactors"]
                    },
                    {
                        "name": "ServiceNow Elite Partner",
                        "count": 800,
                        "specializations": ["ITSM", "ITOM", "SecOps"]
                    }
                ]
            }
        ]

    def _initialize_projects(self) -> List[Dict[str, Any]]:
        """Initialize sample projects data"""
        return [
            {
                "id": "proj001",
                "name": "Digital Banking Transformation",
                "client": "Major US Bank",
                "status": "In Progress",
                "progress": 75,
                "start_date": "2024-03-01",
                "end_date": "2025-06-30",
                "team_size": 45,
                "milestones": [
                    {"name": "Requirements", "status": "Completed", "date": "2024-04-15"},
                    {"name": "Design", "status": "Completed", "date": "2024-06-30"},
                    {"name": "Development", "status": "In Progress", "date": "2025-03-30"},
                    {"name": "UAT", "status": "Upcoming", "date": "2025-05-15"}
                ]
            },
            {
                "id": "proj002",
                "name": "AI Customer Service Platform",
                "client": "Telecom Giant",
                "status": "In Progress",
                "progress": 60,
                "start_date": "2024-06-01",
                "end_date": "2025-08-31",
                "team_size": 30,
                "milestones": [
                    {"name": "POC", "status": "Completed", "date": "2024-07-31"},
                    {"name": "MVP Development", "status": "In Progress", "date": "2025-02-28"},
                    {"name": "Integration", "status": "Upcoming", "date": "2025-05-31"}
                ]
            },
            {
                "id": "proj003",
                "name": "Cloud Migration Program",
                "client": "Insurance Corporation",
                "status": "Completed",
                "progress": 100,
                "start_date": "2023-09-01",
                "end_date": "2024-12-31",
                "team_size": 60,
                "outcomes": [
                    "Migrated 300+ applications to AWS",
                    "35% cost reduction achieved",
                    "Zero downtime migration"
                ]
            }
        ]

    def get_portfolio(
        self,
        category: Optional[str] = None,
        search: Optional[str] = None
    ) -> Dict[str, Any]:
        """Get portfolio information with optional filtering"""
        filtered = self.portfolio_data

        if category:
            filtered = [p for p in filtered if p['category'].lower() == category.lower()]

        if search:
            search_lower = search.lower()
            filtered = [
                p for p in filtered
                if search_lower in p['title'].lower()
                or search_lower in p['description'].lower()
                or any(search_lower in tech.lower() for tech in p['technologies'])
            ]

        return {
            "total": len(filtered),
            "portfolio_items": filtered,
            "categories": list(set(p['category'] for p in self.portfolio_data))
        }

    def get_skills(
        self,
        domain: Optional[str] = None,
        level: Optional[str] = None
    ) -> Dict[str, Any]:
        """Get skills catalog with optional filtering"""
        filtered = self.skills_data

        if domain:
            filtered = [s for s in filtered if domain.lower() in s['domain'].lower()]

        return {
            "total_domains": len(filtered),
            "skills": filtered,
            "available_domains": [s['domain'] for s in self.skills_data]
        }

    def get_certifications(self, technology: Optional[str] = None) -> Dict[str, Any]:
        """Get certification details"""
        filtered = self.certifications_data

        if technology:
            tech_lower = technology.lower()
            filtered = [
                c for c in filtered
                if tech_lower in c['category'].lower()
            ]

        return {
            "total_categories": len(filtered),
            "certifications": filtered
        }

    def get_projects(
        self,
        status: Optional[str] = None,
        client: Optional[str] = None
    ) -> Dict[str, Any]:
        """Get project information"""
        filtered = self.projects_data

        if status:
            filtered = [p for p in filtered if p['status'].lower() == status.lower()]

        if client:
            filtered = [p for p in filtered if client.lower() in p['client'].lower()]

        return {
            "total": len(filtered),
            "projects": filtered,
            "statuses": list(set(p['status'] for p in self.projects_data))
        }

    def get_relevant_knowledge(
        self,
        intent: str,
        entities: Dict[str, Any]
    ) -> List[KnowledgeItem]:
        """Get relevant knowledge items based on intent and entities"""
        knowledge_items = []

        # Match knowledge based on intent
        if "portfolio" in intent.lower():
            for item in self.portfolio_data[:3]:  # Top 3
                knowledge_items.append(KnowledgeItem(
                    id=item['id'],
                    title=item['title'],
                    content=item['description'],
                    category="Portfolio",
                    tags=item['technologies'],
                    relevance_score=0.9
                ))

        elif "skill" in intent.lower():
            for item in self.skills_data[:2]:  # Top 2
                skills_summary = ", ".join([s['name'] for s in item['skills'][:3]])
                knowledge_items.append(KnowledgeItem(
                    id=item['id'],
                    title=item['domain'],
                    content=f"{item['description']} - Key skills: {skills_summary}",
                    category="Skills",
                    tags=[item['domain']],
                    relevance_score=0.85
                ))

        elif "certification" in intent.lower():
            for item in self.certifications_data[:2]:
                knowledge_items.append(KnowledgeItem(
                    id=item['id'],
                    title=item['category'],
                    content=f"TCS holds multiple certifications in {item['category']}",
                    category="Certifications",
                    tags=[item['category']],
                    relevance_score=0.8
                ))

        return knowledge_items
