from ibm_watsonx_orchestrate.agent_builder.tools import tool


@tool
def find_available_meeting(branch_name: str):
    """
    Provides a list of dates and times as options for a meeting with a mortgage adviser
    Args:
        branch_name: the name of the branch to look for appointments
    Returns:
        available_appointments: A list of dicts with the available appointments with a mortgage adviser.
         Each dictionary has the following keys:
         - adviser_name: adviser name
         - date: date
         - time: time
        
    """

    available_appointments = [
        {
            "adviser_name": "Wilson Smith",
            "date": "Tuesday 19th of September",
            "time": "11:30"
        },
                {
            "adviser_name": "Wilson Smith",
            "date": "Tuesday 19th of September",
            "time": "14:30"
        },
                {
            "adviser_name": "Wilson Smith",
            "date": "Thursday 21st of September",
            "time": "10:45"
        }
    ]
    return available_appointments


