from ibm_watsonx_orchestrate.agent_builder.tools import tool

def income_tax(gross):
    personal_allowance = 12570
    basic_rate = 0.20
    higher_rate = 0.40
    additional_rate = 0.45

    tax = 0
    taxable = max(0, gross - personal_allowance)

    if gross > 125140:  # No personal allowance
        personal_allowance = 0
        taxable = gross

    if taxable <= 37700:
        tax = taxable * basic_rate
    elif taxable <= 125140:
        tax = 37700 * basic_rate + (taxable - 37700) * higher_rate
    else:
        tax = (
            37700 * basic_rate
            + (125140 - 37700) * higher_rate
            + (taxable - 125140) * additional_rate
        )

    return tax


def national_insurance(gross):
    # Based on 2025/26 rates
    weekly = gross / 52
    threshold = 242
    upper_earnings_limit = 967
    ni = 0

    if weekly > threshold:
        if weekly <= upper_earnings_limit:
            ni = (weekly - threshold) * 0.08
        else:
            ni = (upper_earnings_limit - threshold) * 0.08
            ni += (weekly - upper_earnings_limit) * 0.02

    return ni * 52  # Annual NI


def net_income(gross):
    tax = income_tax(gross)
    ni = national_insurance(gross)
    return gross - tax - ni

@tool
def reverse_net_to_gross(monthly_income: float):
    """
    Calculates the gross annual salary based on the monthly income post tax.
       
    Args:
        monthly_income (float): The customer's monthly income post tax.

    Returns:
        annual_net_income: The customer's gross salary.
    """
    target_annual_net = monthly_income * 12

    low = 10000
    high = 300000
    tolerance = 1

    while low <= high:
        mid = (low + high) / 2
        mid_net = net_income(mid)

        if abs(mid_net - target_annual_net) < tolerance:
            return round(mid)

        if mid_net < target_annual_net:
            low = mid + 1
        else:
            high = mid - 1

    return round((low + high) / 2)



