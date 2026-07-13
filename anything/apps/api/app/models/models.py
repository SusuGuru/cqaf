from sqlalchemy import Column, String, DateTime, Integer, Float
from datetime import datetime
from app.database.database import Base


class Session(Base):

    __tablename__ = "sessions"

    id = Column(
        String,
        primary_key=True
    )

    mode = Column(
        String
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )


class Event(Base):

    __tablename__ = "events"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    session_id = Column(
        String
    )

    event_type = Column(
        String
    )

    timestamp = Column(
        DateTime,
        default=datetime.utcnow
    )


class QuizResult(Base):

    __tablename__ = "quiz_results"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    session_id = Column(
        String
    )

    quiz_type = Column(
        String
    )

    score = Column(
        Float
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )


class Intervention(Base):

    __tablename__ = "interventions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    session_id = Column(
        String
    )

    intervention_type = Column(
        String
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )