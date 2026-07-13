from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import uuid
from app.services.randomization import assigner
from app.database.database import get_db
from app.models.models import Session as SessionModel


router = APIRouter(
    prefix="/sessions",
    tags=["Sessions"]
)


@router.post("/")
def create_session(
    db: Session = Depends(get_db)
):

    session_id = str(uuid.uuid4())

    mode = assigner.assign()

    session = SessionModel(id=session_id, mode=mode)


    db.add(session)
    db.commit()
    db.refresh(session)


    return {
        "session_id": session.id,
        "mode": session.mode
    }