from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.models import Event

from app.services.cqaf_engine import (
    initialize_session,
    update_interaction,
    complete_step
)


router = APIRouter(
    prefix="/events",
    tags=["Events"]
)


@router.post("/")
def create_event(
    data: dict,
    db: Session = Depends(get_db)
):

    session_id = data.get(
        "session_id"
    )

    event_type = data.get(
        "event_type"
    )


    if event_type == "lesson_start":

        initialize_session(
            session_id
        )


    if event_type == "lesson_complete":

        complete_step(
            session_id
        )


    update_interaction(
        session_id
    )


    event = Event(

        session_id=session_id,

        event_type=event_type
    )


    db.add(event)
    db.commit()
    db.refresh(event)


    return {

        "message": "event recorded",

        "event_id": event.id,

        "cqaf_state": {
            "session_id": session_id
        }
    }