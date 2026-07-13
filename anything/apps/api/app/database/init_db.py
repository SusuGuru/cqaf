from app.database.database import engine
from app.models.models import Base


def create_tables():
    Base.metadata.create_all(
        bind=engine
    )


if __name__ == "__main__":
    create_tables()