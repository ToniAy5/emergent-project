from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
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
app = FastAPI(title="TKS Kurier-Service API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class ContactFormCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    service: Optional[str] = None
    message: str = Field(..., min_length=10, max_length=2000)
    language: str = Field(default="de")

class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    service: Optional[str] = None
    message: str
    language: str
    status: str = Field(default="new")
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class QuoteRequestCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: str
    company: Optional[str] = None
    pickup_address: str
    delivery_address: str
    service_type: str
    weight: Optional[str] = None
    dimensions: Optional[str] = None
    date_needed: Optional[str] = None
    is_hazardous: bool = Field(default=False)
    additional_info: Optional[str] = None
    language: str = Field(default="de")

class QuoteRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    company: Optional[str] = None
    pickup_address: str
    delivery_address: str
    service_type: str
    weight: Optional[str] = None
    dimensions: Optional[str] = None
    date_needed: Optional[str] = None
    is_hazardous: bool
    additional_info: Optional[str] = None
    language: str
    status: str = Field(default="pending")
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# API Routes
@api_router.get("/")
async def root():
    return {"message": "TKS Kurier-Service API", "status": "online"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}

# Contact Form Endpoints
@api_router.post("/contact", response_model=ContactForm)
async def submit_contact_form(input_data: ContactFormCreate):
    """Submit a contact form inquiry"""
    contact_dict = input_data.model_dump()
    contact_obj = ContactForm(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.contact_forms.insert_one(doc)
    return contact_obj

@api_router.get("/contact", response_model=List[ContactForm])
async def get_contact_forms():
    """Get all contact form submissions (admin)"""
    contacts = await db.contact_forms.find({}, {"_id": 0}).to_list(1000)
    for contact in contacts:
        if isinstance(contact.get('created_at'), str):
            contact['created_at'] = datetime.fromisoformat(contact['created_at'])
    return contacts

# Quote Request Endpoints
@api_router.post("/quote", response_model=QuoteRequest)
async def submit_quote_request(input_data: QuoteRequestCreate):
    """Submit a quote request"""
    quote_dict = input_data.model_dump()
    quote_obj = QuoteRequest(**quote_dict)
    
    doc = quote_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.quote_requests.insert_one(doc)
    return quote_obj

@api_router.get("/quote", response_model=List[QuoteRequest])
async def get_quote_requests():
    """Get all quote requests (admin)"""
    quotes = await db.quote_requests.find({}, {"_id": 0}).to_list(1000)
    for quote in quotes:
        if isinstance(quote.get('created_at'), str):
            quote['created_at'] = datetime.fromisoformat(quote['created_at'])
    return quotes

# Services Info Endpoint
@api_router.get("/services")
async def get_services():
    """Get list of available services"""
    return {
        "services": [
            {
                "id": "kurierdienste",
                "name_de": "Kurierdienste",
                "name_en": "Courier Services",
                "description_de": "Express- und Standard-Kurierdienste für schnelle und zuverlässige Lieferungen.",
                "description_en": "Express and standard courier services for fast and reliable deliveries."
            },
            {
                "id": "same-day",
                "name_de": "Same-Day & Eiltransporte",
                "name_en": "Same-Day & Express Transport",
                "description_de": "Eilige Sendungen noch am selben Tag zugestellt – deutschlandweit.",
                "description_en": "Urgent shipments delivered the same day – nationwide."
            },
            {
                "id": "gefahrgut",
                "name_de": "Gefahrgut & ADR-Schulung",
                "name_en": "Hazardous Goods & ADR Training",
                "description_de": "Geringfügige Gefahrguttransporte und ADR-Unterweisungen nach ADR 1.3.",
                "description_en": "Minor hazardous goods transport and ADR training according to ADR 1.3."
            },
            {
                "id": "sondertransporte",
                "name_de": "Paket- & Sondertransporte",
                "name_en": "Parcel & Special Transport",
                "description_de": "Flexible Lösungen für Pakete und Sondersendungen jeder Art.",
                "description_en": "Flexible solutions for parcels and special shipments of all kinds."
            },
            {
                "id": "verteilertouren",
                "name_de": "Verteilertouren",
                "name_en": "Distribution Routes",
                "description_de": "Effiziente Verteilertouren für regelmäßige Lieferungen.",
                "description_en": "Efficient distribution routes for regular deliveries."
            }
        ]
    }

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
