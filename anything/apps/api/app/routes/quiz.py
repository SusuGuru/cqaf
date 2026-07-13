from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.models import QuizResult


router = APIRouter(
    prefix="/quiz",
    tags=["Quiz"]
)



@router.post("/immediate")
def submit_immediate_quiz(
    data: dict,
    db: Session = Depends(get_db)
):

    result = QuizResult(

        session_id=data.get(
            "session_id"
        ),

        quiz_type="immediate",

        score=data.get(
            "score"
        )
    )


    db.add(result)
    db.commit()
    db.refresh(result)


    return {
        "message": "Immediate quiz saved",
        "quiz_id": result.id
    }



@router.post("/delayed")
def submit_delayed_quiz(
    data: dict,
    db: Session = Depends(get_db)
):

    result = QuizResult(

        session_id=data.get(
            "session_id"
        ),

        quiz_type="delayed",

        score=data.get(
            "score"
        )
    )


    db.add(result)
    db.commit()
    db.refresh(result)


    return {
        "message": "Delayed quiz saved",
        "quiz_id": result.id
    }



@router.get("/")
def get_quiz_results(
    db: Session = Depends(get_db)
):

    results = db.query(
        QuizResult
    ).all()


    return {
        "quiz_results": [
            {
                "session_id": r.session_id,
                "type": r.quiz_type,
                "score": r.score
            }
            for r in results
        ]
    }