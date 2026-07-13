from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.models import Event, Session as SessionModel
from app.services.metrics_engine import attention_score


router = APIRouter(
    prefix="/results",
    tags=["Results"]
)


@router.get("/")
def get_results(
    db: Session = Depends(get_db)
):

    sessions = db.query(
        SessionModel
    ).all()


    results = []


    for session in sessions:

        events = db.query(
            Event
        ).filter(
            Event.session_id == session.id
        ).all()


        results.append({

            "session_id": session.id,

            "mode": session.mode,

            "event_count": len(events),

            "attention_score": attention_score(events)

        })


    return {
        "results": results
    }