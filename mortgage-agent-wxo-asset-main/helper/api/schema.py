from pydantic import BaseModel
from typing import List, Dict


class SavingsInfo(BaseModel):
    type: str
    balance: float


class BorrowingInfo(BaseModel):
    type: str
    balance: float
    monthly_payment: float
    interest_rate: str
    term_length: int
    remaining_term: int


class MortgageInfo(BaseModel):
    balance: float
    monthly_payment: float
    interest_rate: str
    term_length: int
    remaining_term: int


class CustomerInfo(BaseModel):
    account_number: int
    account_type: str
    first_name: str
    last_name: str
    address: str
    monthly_income: float
    savings: List[SavingsInfo]
    borrowing: List[BorrowingInfo]
    mortgage: List[MortgageInfo]
