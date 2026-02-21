from server_types import JourneyQuery
import pandas as pd

C = 3e5
LY_TO_KM = 9.461e12
SCS_TO_YRS = 3.17098e-8
CRYO_COST = 5000

def travel_time(distance, velocity):
    time_taken = ((distance * LY_TO_KM) / velocity) * SCS_TO_YRS
    return time_taken

def travel_costs(distance, transport, airline_modifier, cryo_status):
    transports = {"Explorer 19 Shuttle": {"velocity": 16.5, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0}, 
                 "Turing Speeder": {"velocity": 150.0, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0}, 
                 "VX-A3 Slingshot": {"velocity": 700.0}, 
                 "Deep Space 10 Fusion Shuttle": {"velocity": 5000.0, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0},
                 "Gen 1 Warper": {"velocity": 2e5, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0}}
    selected_transport = transports[transport]
    time_taken = travel_time(distance, selected_transport["velocity"])
    if cryo_status:
        cost = selected_transport["maintenance"] * time_taken + \
               selected_transport["insurance"] * time_taken + \
               CRYO_COST * time_taken
    else:
        cost = selected_transport["living_cost"] * time_taken + \
        selected_transport["maintenance"] * time_taken + \
        selected_transport["insurance"] * time_taken
    return cost * airline_modifier, time_taken, selected_transport["living_cost"]

def get_journeys(query : JourneyQuery | None = None):
    unpacked = query.model_dump(exclude_none=True).items()
    source_planet = unpacked["source_planet"]
    destination_planet = unpacked["destination_planet"]
    distance = unpacked["distance"]
    cryo = unpacked["cryo"]
    transports = {"Explorer 19 Shuttle": {"velocity": 16.5, "maintenance": 10000, "living_cost": 1000, "insurance": 5000}, 
                 "Turing Speeder": {"velocity": 150.0, "maintenance": 15000, "living_cost": 1500, "insurance": 3000}, 
                 "VX-A3 Slingshot": {"velocity": 700.0, "maintenance": 25000, "living_cost": 700, "insurance": 2000}, 
                 "Deep Space 10 Fusion Shuttle": {"velocity": 5000.0, "maintenance":60000, "living_cost": 4000, "insurance": 1000},
                 "Gen 1 Warper": {"velocity": 2e5, "maintenance": 150000, "living_cost": 1000, "insurance": 10000}}
    airlines = {"SolarFlairways": 1.0 , 
            "Galactinomical": 0.6, 
            "Kepler Shuttles": 0.8, 
            "Air Zeta": 1.2, 
            "Carrington Luxe": 1.5,
            "Beltrans AG": 0.4}
    journeys = []
    for airline in airlines.keys():
        for transport in transports.keys():
            if airline == "Galactinomical" or airline == "Beltalowdairways":
                if transport == "Gen 1 Warper" or transport == "Deep Space 10 Fusion Shuttle" or transport == "VX-A3 Slingshot":
                    continue
            cost_modifier = airlines[airline]
            final_cost, time_taken = travel_costs(distance, transport, cost_modifier, cryo)
            journey = {"source_planet": source_planet, 
                       "destination_planet": destination_planet,
                       "airline": airline,
                       "final_cost": final_cost,
                       "airline_markup": cost_modifier,
                       "transport": transport,
                       "time_taken": time_taken,
                       "maintenance": transport["maintenance"],
                       "living_cost": transport["living_cost"],
                       "insurance": transport["insurance"]}
            journeys.append(journey)
    return pd.DataFrame(journeys)
    
