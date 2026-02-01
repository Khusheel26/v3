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
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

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
class ContactFormSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    service: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    service: str
    message: str

class ContactFormResponse(BaseModel):
    status: str
    message: str
    id: str


# Email Service
async def send_contact_emails(submission: ContactFormSubmission):
    """Send emails to Tech V3 and acknowledgment to user"""
    try:
        sg = SendGridAPIClient(os.environ.get('SENDGRID_API_KEY'))
        sender_email = os.environ.get('SENDER_EMAIL')
        techv3_email = os.environ.get('TECHV3_EMAIL')
        
        logging.info(f"Attempting to send emails - From: {sender_email}, To Tech V3: {techv3_email}, To User: {submission.email}")
        
        # Email to Tech V3
        techv3_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181B;">
                <h2 style="color: #4F46E5;">New Contact Form Submission</h2>
                <div style="background: #FAFAFA; padding: 20px; border-left: 4px solid #4F46E5;">
                    <p><strong>Name:</strong> {submission.name}</p>
                    <p><strong>Email:</strong> {submission.email}</p>
                    <p><strong>Phone:</strong> {submission.phone or 'Not provided'}</p>
                    <p><strong>Company:</strong> {submission.company or 'Not provided'}</p>
                    <p><strong>Service Interested In:</strong> {submission.service}</p>
                    <p><strong>Message:</strong></p>
                    <p style="background: white; padding: 15px; border-radius: 4px;">{submission.message}</p>
                    <p style="color: #71717A; font-size: 12px; margin-top: 20px;">Submitted at: {submission.timestamp.strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
                </div>
            </body>
        </html>
        """
        
        techv3_message = Mail(
            from_email=sender_email,
            to_emails=techv3_email,
            subject=f"New Contact Form Submission - {submission.service}",
            html_content=techv3_content
        )
        
        # Acknowledgment email to user
        user_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181B;">
                <h2 style="color: #4F46E5;">Thank You for Contacting Tech V3!</h2>
                <p>Hi {submission.name},</p>
                <p>We've received your inquiry about <strong>{submission.service}</strong> and appreciate you reaching out to us.</p>
                <div style="background: #FAFAFA; padding: 20px; margin: 20px 0; border-left: 4px solid #F59E0B;">
                    <p><strong>Your Message:</strong></p>
                    <p style="background: white; padding: 15px; border-radius: 4px;">{submission.message}</p>
                </div>
                <p>Our team will review your request and get back to you within 24 hours.</p>
                <p>In the meantime, feel free to explore our services or reach out to us at {techv3_email}.</p>
                <p style="margin-top: 30px;">Best regards,<br/><strong>The Tech V3 Team</strong></p>
                <hr style="border: none; border-top: 1px solid #E4E4E7; margin: 30px 0;"/>
                <p style="color: #71717A; font-size: 12px;">Tech V3 - Your trusted IT solutions partner</p>
            </body>
        </html>
        """
        
        user_message = Mail(
            from_email=sender_email,
            to_emails=submission.email,
            subject="Thank You for Contacting Tech V3",
            html_content=user_content
        )
        
        # Send both emails
        response1 = sg.send(techv3_message)
        logging.info(f"Email to Tech V3 sent - Status: {response1.status_code}")
        
        response2 = sg.send(user_message)
        logging.info(f"Email to user sent - Status: {response2.status_code}")
        
        return True
    except Exception as e:
        logging.error(f"Failed to send emails: {str(e)}")
        return False


# API Routes
@api_router.get("/")
async def root():
    return {"message": "Tech V3 API"}

@api_router.post("/contact", response_model=ContactFormResponse)
async def create_contact_submission(input: ContactFormCreate):
    """Handle contact form submission"""
    try:
        # Create submission object
        submission_dict = input.model_dump()
        submission = ContactFormSubmission(**submission_dict)
        
        # Store in MongoDB
        doc = submission.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        await db.contact_submissions.insert_one(doc)
        
        # Send emails asynchronously
        await send_contact_emails(submission)
        
        return ContactFormResponse(
            status="success",
            message="Thank you for contacting us! We'll get back to you soon.",
            id=submission.id
        )
    except Exception as e:
        logging.error(f"Error processing contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to process your request. Please try again.")

@api_router.get("/contact", response_model=List[ContactFormSubmission])
async def get_contact_submissions():
    """Get all contact form submissions"""
    try:
        submissions = await db.contact_submissions.find({}, {"_id": 0}).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for submission in submissions:
            if isinstance(submission['timestamp'], str):
                submission['timestamp'] = datetime.fromisoformat(submission['timestamp'])
        
        return submissions
    except Exception as e:
        logging.error(f"Error fetching submissions: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch submissions")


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