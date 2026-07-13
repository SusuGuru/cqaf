from fastapi import FastAPI

from app.routes import sessions
from app.routes import events
from app.routes import results
from app.routes import quiz
from app.routes import interventions
from app.routes import analytics

app = FastAPI(
    title="CQAF API",
    description="Cognitive Quality Adaptive Framework API",
    version="1.0.0"
)


app.include_router(
    sessions.router
)

app.include_router(
    events.router
)

app.include_router(
    results.router
)

app.include_router(
    quiz.router
)

app.include_router(
    interventions.router
)

app.include_router(
    analytics.router
)

@app.get("/")
def root():

    return {
        "message": "CQAF API running"
    }