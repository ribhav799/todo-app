import os
from fastapi import APIRouter, HTTPException
from schema import CustomerInfo

router = APIRouter()



@router.get("/get-customer-details")
def get_customer_details(customer_id: int):
    try:
        customer_details = {
            1: {
                "account_number": 455633722,
                "account_type": "premier",
                "first_name": "Johnathan",
                "last_name": "David",
                "address": "76 Upper Ground, London SE1 9PZ",
                "monthly_income": 1000,
                "savings": [],
                "borrowing": [],
                "mortgage": [],
            },
            2: {
                "account_number": 455633721,
                "account_type": "premier",
                "first_name": "Will",
                "last_name": "Jones",
                "address": "1 Pudding Mill Ln, London E15 2RU",
                "monthly_income": 5000,
                "savings": [{"type": "Regular Saver", "balance": 45532.2}],
                "borrowing": [
                    {
                        "type": "Car Loan",
                        "balance": 6200.50,
                        "monthly_payment": 275.00,
                        "interest_rate": "4.5% fixed",
                        "term_length": 60,
                        "remaining_term": 22,
                    }
                ],
                "mortgage": [],
            },
        }

        return customer_details[customer_id]
    except Exception as e:
        raise HTTPException(500, "Could not create draft API")


@router.post("/apply-for-overdraft")
def apply_for_overdraft():
    try:
        return True
    except Exception as e:
        raise HTTPException(500, "Could not create draft API")
