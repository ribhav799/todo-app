from ibm_watsonx_orchestrate.agent_builder.tools import tool


@tool
def calculate_mortgage_affordability(savings: float, annual_income: float):
    """
    Calculates the mortgage affordability of the customer based on savings and monthly income.
    
    Determines potential loan amount, deposit, and potential property value the customer can afford.    

    Args:
        savings (float): The amount of savings the customer has in a Savings Account.
        annual_income (float): The customer's annual gross income.

    Returns:
        dict: Contains:
            - potential_loan_amount (float): Estimated maximum loan the customer could afford to borrow.
            - deposit (float): The deposit amount the customer could provide.
            - potential_property_value (float): Estimated property value the customer could afford.
    """
    
    # Calculate mortgage affordability based on standard lending criteria
    # Typically, lenders allow 4-5x annual income for mortgage
    potential_loan_amount = annual_income * 4.5  # Conservative multiplier
    
    # Use HTB savings as deposit
    deposit = savings
    
    # Total property value is loan + deposit
    potential_property_value = potential_loan_amount + deposit
    
    return {
        "potential_loan_amount": round(potential_loan_amount, 2),
        "deposit": round(deposit, 2),
        "potential_property_value": round(potential_property_value, 2)
    }