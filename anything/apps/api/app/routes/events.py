from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.models import Event


router = APIRouter(
    prefix="/events",
    tags=["Events"]
)


@router.post("/")
def create_event(
    data: dict,
    db: Session = Depends(get_db)
):

    event = Event(
        session_id=data.get(
            "session_id"
        ),

        event_type=data.get(
            "event_type"
        )
    )


    db.add(event)
    db.commit()
    db.refresh(event)


    return {
        "message": "event recorded",
        "event_id": event.id
    }