from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.models import (
    Session as SessionModel,
    Event,
    QuizResult,
    Intervention
)

from app.services.analytics_engine import (
    calculate_attention,
    calculate_retention
)


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)



@router.get("/")
def analytics(
    db: Session = Depends(get_db)
):

    sessions = db.query(
        SessionModel
    ).all()


    data = {

        "control": {
            "sessions": 0,
            "attention": [],
            "retention": []
        },

        "cqaf": {
            "sessions": 0,
            "attention": [],
            "retention": []
        }
    }



    for session in sessions:

        events = db.query(
            Event
        ).filter(
            Event.session_id == session.id
        ).all()


        quizzes = db.query(
            QuizResult
        ).filter(
            QuizResult.session_id == session.id
        ).all()


        interventions = db.query(
            Intervention
        ).filter(
            Intervention.session_id == session.id
        ).all()


        group = session.mode


        data[group]["sessions"] += 1


        data[group]["attention"].append(
            calculate_attention(
                events,
                interventions
            )
        )


        data[group]["retention"].append(
            calculate_retention(
                quizzes
            )
        )



    for group in data:

        if data[group]["attention"]:

            data[group]["average_attention"] = round(
                sum(data[group]["attention"]) /
                len(data[group]["attention"]),
                3
            )

        else:

            data[group]["average_attention"] = 0



        if data[group]["retention"]:

            data[group]["average_retention"] = round(
                sum(data[group]["retention"]) /
                len(data[group]["retention"]),
                3
            )

        else:

            data[group]["average_retention"] = 0



    return data