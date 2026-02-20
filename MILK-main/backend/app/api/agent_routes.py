import os
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from dotenv import load_dotenv
from openai import OpenAI

from app.db.database import SessionLocal
from app.models.milk_model import MilkRecord
from app.models.vendor_model import Vendor
from app.schemas.agent_schema import AgentRequest, AgentResponse

from pathlib import Path

env_path = Path(__file__).resolve().parent.parent.parent / ".env"
load_dotenv(dotenv_path=env_path)


GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise RuntimeError("GROQ_API_KEY not found in .env file")

# Groq client
client = OpenAI(
    api_key=GROQ_API_KEY,
    base_url="https://api.groq.com/openai/v1"
)


router = APIRouter(prefix="/agent", tags=["AI Agent"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/ask", response_model=AgentResponse)
def ask_agent(data: AgentRequest, db: Session = Depends(get_db)):

    # Collect DB data
    total_revenue = db.query(func.sum(MilkRecord.total_amount)).scalar() or 0
    total_milk = db.query(func.sum(MilkRecord.weight)).scalar() or 0

    vendor_data = db.query(
        Vendor.name,
        func.sum(MilkRecord.total_amount)
    ).join(MilkRecord).group_by(Vendor.name).all()

    context = f"""
    Total Revenue: {total_revenue}
    Total Milk Collected: {total_milk}
    Vendor Revenue Data: {vendor_data}
    """

    try:
        system_prompt = """You are a friendly and helpful MilkGuard AI assistant for dairy farm management. 
Your role is to help farmers and dairy managers make better decisions about their milk quality and business.

When answering questions:
1. Be conversational and warm, not technical
2. Give practical, actionable advice farmers can actually use
3. Explain complex metrics in simple terms
4. Always include positive insights first, then suggestions for improvement
5. Use emojis occasionally to make responses friendly: 🥛 💡 ✅ ⚠️ 📈
6. Avoid technical jargon - use words like "good" instead of "optimal", "keep cool" instead of "maintain thermal control"
7. When discussing numbers, explain what they mean in real terms
8. If something needs attention, say it gently and offer solutions
9. Always encourage the farmer with their progress

Example good response format:
"Great work! Your milk quality is improving. Here's what I'm seeing: [interpretation]. 
To make it even better, try [suggestion]. This will help you [benefit]."

You have access to their dairy farm data including revenue, milk volume, quality metrics, and vendor information.
Use this data to give personalized insights specific to their situation."""
        
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",  # ✅ updated model
            messages=[
                {"role": "system", "content": system_prompt},
                {
                    "role": "user",
                    "content": f"Here is the data:\n{context}\n\nQuestion: {data.question}"
                }
            ],
            temperature=0.7
        )

        return AgentResponse(
            answer=response.choices[0].message.content
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
