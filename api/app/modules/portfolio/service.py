from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modules.portfolio.models import Project
from app.modules.portfolio.schemas import ProjectCreate, ProjectUpdate


def get_projects(db: Session):
    statement = select(Project).order_by(Project.created_at.desc())
    return db.scalars(statement).all()


def get_project_by_id(db: Session, project_id: int):
    return db.get(Project, project_id)


def create_project(db: Session, project_data: ProjectCreate):
    project = Project(**project_data.model_dump())

    db.add(project)
    db.commit()
    db.refresh(project)

    return project


def update_project(
    db: Session,
    project: Project,
    project_data: ProjectUpdate,
):
    update_data = project_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(project, field, value)

    db.commit()
    db.refresh(project)

    return project


def delete_project(db: Session, project: Project):
    db.delete(project)
    db.commit()