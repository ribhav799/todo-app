from ibm_watsonx_orchestrate.agent_builder.tools import tool


CUSTOMER_DETAILS = {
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


@tool
def get_customer_details(customer_id: int):
    """
    Returns customer details based on customer id
    Args: 
        customer_id: integer of the customer's id
    Returns:
        details: A dict with all the details related to the customer
         Each dictionary has the following keys:
            - account_number: the account number
            - account_type: the account type
            - first_name: first name of the customer
            - last_name: last name of the customer
            - address: the customer's address
            - monthly_income: the monthly income of the customer post tax
            - savings: a list of all the savings products that the customer has
            - borrowing: a list of all the borrowing products that the customer has
            - mortgage: a list of all the mortgages that the customer has
        
    """
    return CUSTOMER_DETAILS.get(customer_id)


