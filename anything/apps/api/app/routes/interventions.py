from fastapi import APIRouter

from app.services.cqaf_engine import (
    get_intervention,
    get_session_state
)


router = APIRouter(
    prefix="/interventions",
    tags=["Interventions"]
)


@router.get("/{session_id}")
def check_intervention(session_id: str):

    intervention = get_intervention(
        session_id
    )

    state = get_session_state(
        session_id
    )

    return {
        "session_id": session_id,
        "intervention": intervention,
        "state": state
    }