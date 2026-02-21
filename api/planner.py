
C = 3e5
LY_TO_KM = 9.461e12
SCS_TO_YRS = 3.17098e-8

def travel_time(distance, transport, airline):
    airlines = {"SolarFlairways": 1.0 , 
                "Galactinomical": 0.6, 
                "Kepler Shuttles": 0.8, 
                "Air Zeta": 1.2, 
                "Carrington Luxe": 1.5,
                "BeltalowdAirways": 0.4}
    airline_modifier = airlines[airline]
    transports = {"Explorer 19 Shuttle": 16.5, 
                 "Turing Speeder": 150.0, 
                 "VX-A3 Slingshot": 700.0, 
                 "Deep Space 10 Fusion Shuttle": 5000.0,
                 "Gen 1 Warper": 2e5}
    speed = transports[transport] * airline_modifier
    time_taken = ((distance * LY_TO_KM) / speed) * SCS_TO_YRS
    return time_taken

def travel_costs(distance, transport, cryo_status):
    pass

