C = 3e5
LY_TO_KM = 9.461e12
SCS_TO_YRS = 3.17098e-8
CRYO_COST = 5000

def travel_time(distance, vehicle_velocity, airline):
    airlines = {"SolarFlairways": 1.0 , 
                "Galactinomical": 0.6, 
                "Kepler Shuttles": 0.8, 
                "Air Zeta": 1.2, 
                "Carrington Luxe": 1.5,
                "BeltalowdAirways": 0.4}
    airline_modifier = airlines[airline]

    velocity = vehicle_velocity * airline_modifier
    time_taken = ((distance * LY_TO_KM) / velocity) * SCS_TO_YRS
    return time_taken

def travel_costs(distance, transport, airline, cryo_status):
    transports = {"Explorer 19 Shuttle": {"velocity": 16.5, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0}, 
                 "Turing Speeder": {"velocity": 150.0, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0}, 
                 "VX-A3 Slingshot": {"velocity": 700.0}, 
                 "Deep Space 10 Fusion Shuttle": {"velocity": 5000.0, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0},
                 "Gen 1 Warper": {"velocity": 2e5, "maintenance": 0.0, "living_cost": 0.0, "insurance": 0.0}}
    selected_transport = transports[transport]
    time_taken = travel_time(distance, selected_transport["velocity"], airline)
    if cryo_status:
        cost = selected_transport["maintenance"] * time_taken + \
               selected_transport["insurance"] * time_taken + \
               CRYO_COST * time_taken
    else:
        cost = selected_transport["living_cost"] * time_taken + \
        selected_transport["maintenance"] * time_taken + \
        selected_transport["insurance"] * time_taken
    return cost, time_taken


