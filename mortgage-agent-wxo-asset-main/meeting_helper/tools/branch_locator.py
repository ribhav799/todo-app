from geopy.geocoders import Nominatim
from geopy.distance import geodesic

from ibm_watsonx_orchestrate.agent_builder.tools import tool


# 5 LOLA Bank branch locations in London (name, address, lat, lon)
BRANCHES = [
    {"name": "LOLA Bank Coin Street","address":"Coin Street Neighbourhood Centre, 108 Stamford Street, London SE1 9NH","lat":51.5062031,"lon":-0.1106563},
    {"name": "LOLA Bank Dalston","address":"148 Kingsland High Street, London E8 2NS","lat":51.5505438,"lon":-0.0748686},
    {"name": "LOLA Bank Elephant & Castle", "address": "Metro Central Heights, 119 Newington Causeway, Elephant and Castle, London SE1 6BA", "lat": 51.4954193, "lon": -0.0992304},
    {"name": "LOLA Bank St Christopher's Place", "address": "16-18 St Christopher's Place, London W1U 1EG", "lat": 51.5150717, "lon": -0.1502056},
    {"name": "LOLA Bank Victoria", "address": "17 Cardinal Walk, Cardinal Place, London SW1E 5JE", "lat": 51.4976354, "lon": -0.1402214}
]

def geocode_address(address):
    """Convert an address to latitude and longitude using Nominatim"""
    geolocator = Nominatim(user_agent="lola_locator_app")
    location = geolocator.geocode(address)
    if not location:
        raise ValueError("Could not geocode the address.")
    return (location.latitude, location.longitude)

@tool
def find_nearest_branches_lola(user_address: str):
    """
    Calculate distances and return the n nearest branches
    Args: 
        user_address: string of the customer's address
    Returns:
        branches: A list of dicts with the top n closest branches to the customer's location.
         Each dictionary has the following keys:
         - name: branch name
         - address: branch address
         - distance_km: the distance between the customer's location and the branch address
        
    """
    n = 3 # return the top 3 closest branches
    results = []
    user_location = geocode_address(user_address)
    for branch in BRANCHES:
        branch_location = (branch['lat'], branch['lon'])
        distance = geodesic(user_location, branch_location).km
        results.append({
            'name': branch['name'],
            'address': branch['address'],
            'distance_km': round(distance, 2)
        })
    results.sort(key=lambda x: x['distance_km'])
    return results[:n]