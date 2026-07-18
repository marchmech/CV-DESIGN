from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
import smtplib
from email.message import EmailMessage
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)

    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])

    return status_checks


# Portfolio project models
class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str
    title: str
    subtitle: str
    category: str
    year: str
    color: str
    variant: str
    images: List[str] = Field(default_factory=list)
    problem: str
    solution: str
    result: str


SEED_PROJECTS = [
    {
        "id": "lagupay", "title": "LaguPay", "subtitle": "Move money. Level up.",
        "category": "UX / UI Design — Digital Product", "year": "2024", "color": "#F7A13B", "variant": "phones",
        "images": [],
        "problem": "Users abandoned onboarding due to trust gaps and confusing flows.",
        "solution": "A dark, confident brand paired with progressive disclosure and clean money flows.",
        "result": "+42% onboarding completion — 4.8 store rating — -38% support tickets.",
    },
    {
        "id": "loopdesk", "title": "Loopdesk Analytics", "subtitle": "Revenue intelligence, in one glance.",
        "category": "Data Analysis — Dashboard Design", "year": "2024", "color": "#6C4CF1", "variant": "phones-dark",
        "images": ["/projects/loopdesk/01.png", "/projects/loopdesk/02.png", "/projects/loopdesk/03.png", "/projects/loopdesk/04.png", "/projects/loopdesk/05.png", "/projects/loopdesk/06.png", "/projects/loopdesk/07.png", "/projects/loopdesk/08.png", "/projects/loopdesk/09.png", "/projects/loopdesk/10.png"],
        "problem": "Ops teams pulled numbers from 6 tools with no single source of truth.",
        "solution": "A unified mobile-first analytics experience that surfaces churn risk, MRR and channel health.",
        "result": "$1.52M ARR pipeline surfaced — 31% reduction in churn risk.",
    },
    {
        "id": "halo", "title": "Halo Marketing", "subtitle": "Content that converts.",
        "category": "Social Media — Marketing Strategy", "year": "2024", "color": "#F7A13B", "variant": "phones-warm",
        "images": ["/projects/halo/01.png", "/projects/halo/02.png", "/projects/halo/03.png", "/projects/halo/04.png", "/projects/halo/05.png", "/projects/halo/06.png", "/projects/halo/07.png", "/projects/halo/08.png", "/projects/halo/09.png"],
        "problem": "Fragmented content across channels with no clear performance narrative.",
        "solution": "Editorial calendar, brand systems and paid + organic playbooks — designed and shipped.",
        "result": "+23.5% revenue growth — +18% ROI improvement — 3× engagement.",
    },
    {
        "id": "quallo", "title": "Quallo", "subtitle": "Banking made for everyone.",
        "category": "UX Research — Inclusive Banking", "year": "2024", "color": "#0A0A0A", "variant": "phones-mono",
        "images": ["/projects/quallo/01.jpg", "/projects/quallo/02.jpg", "/projects/quallo/03.jpg", "/projects/quallo/04.jpg", "/projects/quallo/brand.jpg", "/projects/quallo/overview.jpg", "/projects/quallo/personas.jpg"],
        "problem": "Traditional Nigerian banking failed unbanked, informal and low-literacy users.",
        "solution": "A 7-document UX research system for an inclusive Nigerian digital bank.",
        "result": "7 research artifacts — 5 personas — 8 primary flows — production-ready.",
    },
    {
        "id": "shukrentals", "title": "ShukRentals", "subtitle": "Trust once. Rent anything.",
        "category": "Product Design — Marketplace", "year": "2024", "color": "#6C4CF1", "variant": "artifact",
        "images": ["/projects/shukrentals/overview.jpg", "/projects/shukrentals/system.jpg", "/projects/shukrentals/dashboard.jpg", "/projects/shukrentals/brand.jpg"],
        "problem": "Rental marketplaces suffered from broken trust loops and category chaos.",
        "solution": "A 4-document product design system for a multi-category rental marketplace with trust-first flows.",
        "result": "4 artifacts — cross-category trust journey — measurable success dashboard.",
    },
    {
        "id": "bodygoal", "title": "BodyGoal", "subtitle": "Compassion-first wellness.",
        "category": "Product Design — Wellness", "year": "2024", "color": "#F7A13B", "variant": "artifact-warm",
        "images": ["/projects/bodygoal/overview.jpg", "/projects/bodygoal/brand.jpg", "/projects/bodygoal/personas.jpg"],
        "problem": "Wellness apps punish users with streaks, calorie shame and militant tone.",
        "solution": "A compassion-first wellness platform uniting movement, food, sleep and mind — 3 documents. No guilt, no extremes.",
        "result": "3 artifacts — 4 pillars of wellness — humane experience system.",
    },
    {
        "id": "lens", "title": "Through the Lens", "subtitle": "Photography & cinematography.",
        "category": "Visual Storytelling", "year": "2016 — 2025", "color": "#F7A13B", "variant": "editorial",
        "images": [],
        "problem": "Broadcast and brand clients needed cinematic content at speed.",
        "solution": "End-to-end direction, colour and post — from Silverbird deadlines to indie shorts.",
        "result": "9 years, 80+ productions, one lens.",
    },
]


@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    projects = await db.projects.find({}, {"_id": 0}).to_list(1000)
    return projects


@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    project = await db.projects.find_one({"id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


# Contact form
CONTACT_EMAIL = os.environ.get("CONTACT_EMAIL", "pro.collinsv@gmail.com")
SMTP_HOST = os.environ.get("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ.get("SMTP_USER")
SMTP_PASSWORD = os.environ.get("SMTP_PASSWORD")


class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str] = None
    service: Optional[str] = None
    budget: Optional[str] = None
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    @field_validator("name", "email", "message")
    @classmethod
    def not_blank(cls, v):
        if not v or not v.strip():
            raise ValueError("must not be blank")
        return v.strip()

    @field_validator("email")
    @classmethod
    def looks_like_email(cls, v):
        if "@" not in v or "." not in v.split("@")[-1]:
            raise ValueError("must be a valid email address")
        return v


def _send_contact_email_sync(submission: ContactSubmission) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"New project inquiry from {submission.name}"
    msg["From"] = SMTP_USER
    msg["To"] = CONTACT_EMAIL
    msg["Reply-To"] = submission.email
    msg.set_content(
        f"Name: {submission.name}\n"
        f"Email: {submission.email}\n"
        f"Company: {submission.company or '—'}\n"
        f"Service: {submission.service or '—'}\n"
        f"Budget: {submission.budget or '—'}\n\n"
        f"Message:\n{submission.message}\n"
    )

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as server:
        server.starttls()
        server.login(SMTP_USER, SMTP_PASSWORD)
        server.send_message(msg)


@api_router.post("/contact", response_model=ContactSubmission)
async def submit_contact(input: ContactSubmission):
    doc = input.model_dump()
    doc["timestamp"] = doc["timestamp"].isoformat()
    await db.contact_submissions.insert_one(doc)

    if SMTP_USER and SMTP_PASSWORD:
        try:
            await asyncio.to_thread(_send_contact_email_sync, input)
        except Exception:
            logger.exception("Failed to send contact email for submission %s", input.id)
    else:
        logger.warning("SMTP_USER/SMTP_PASSWORD not configured — contact submission %s stored but no email sent", input.id)

    return input


@app.on_event("startup")
async def seed_projects():
    if await db.projects.count_documents({}) == 0:
        await db.projects.insert_many(SEED_PROJECTS)


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()