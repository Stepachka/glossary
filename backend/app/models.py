from typing import Optional
from sqlmodel import SQLModel, Field

class TermBase(SQLModel):
    word: str
    definition: str
    source: Optional[str] = None
    # Координаты для React Flow
    pos_x: float = 0.0
    pos_y: float = 0.0

class Term(TermBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

class TermCreate(TermBase):
    pass