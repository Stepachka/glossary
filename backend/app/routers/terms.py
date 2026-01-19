from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlmodel import select
from typing import List

from app.database import get_session
from app.models import Term, TermCreate

router = APIRouter(prefix="/terms", tags=["terms"])

@router.get("/", response_model=List[Term])
async def get_terms(session: AsyncSession = Depends(get_session)):
    result = await session.execute(select(Term))
    return result.scalars().all()

@router.post("/", response_model=Term)
async def create_term(term: TermCreate, session: AsyncSession = Depends(get_session)):
    db_term = Term.model_validate(term)
    session.add(db_term)
    await session.commit()
    await session.refresh(db_term)
    return db_term