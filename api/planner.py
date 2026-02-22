import numpy as np
import pandas as pd
from server_types import JourneyQuery

C = 3e5
LY_TO_KM = 9.461e12
SCS_TO_YRS = 3.17098e-8
CRYO_COST = 50000


def travel_time(distance, velocity):
    time_taken = ((distance * LY_TO_KM) / velocity) * SCS_TO_YRS
    return time_taken


def travel_costs(distance, transports, transport, airline_modifier, cryo_status):
    time_taken = travel_time(distance, transports[transport]["velocity"])
    if cryo_status:
        cost = (
            transports[transport]["base_cost"] * time_taken
            + transports[transport]["insurance"] * time_taken
            + CRYO_COST
        )
    else:
        cost = (
            transports[transport]["living_cost"] * time_taken
            + transports[transport]["base_cost"] * time_taken
            + transports[transport]["insurance"] * time_taken
        )
    return cost * airline_modifier, time_taken


def survival(distance, time_taken, transport, velocity, cryo_status):
    alpha, beta, gamma, delta, epsilon = 2e-5, 5e-8, 0.15, 0.01, 0.01
    if transport == "Explorer 19 Shuttle":
        risk_factor = 0.6
    elif transport == "Turing Speeder":
        risk_factor = 0.3
    elif transport == "VX-A3 Slingshot":
        risk_factor = 0.8
    elif transport == "Deep Space 10 Fusion Shuttle":
        risk_factor = 0.1
    elif transport == "Gen 1 Warper":
        risk_factor = 1.8
    else:
        risk_factor = 0.5
    velocity_frac = velocity / C
    H = (
        alpha * distance
        + beta * time_taken
        + gamma * risk_factor
        + delta * velocity_frac**2
        + epsilon * cryo_status
    )
    P_survival = np.exp(-H)
    return P_survival


def get_journeys(query: JourneyQuery):
    unpacked = query.model_dump(exclude_none=True)
    source_planet = unpacked["source_planet"]
    destination_planet = unpacked["destination_planet"]
    distance = unpacked["distance"]
    max_cost = unpacked["max_cost"]
    max_time = unpacked["max_time"]
    cryo = unpacked["cryo"]
    target_airlines = unpacked["airlines"]
    target_transports = unpacked["ship_types"]
    transports = {
        "Explorer 19 Shuttle": {
            "velocity": 16.5,
            "base_cost": 0.08,
            "living_cost": 0.1,
            "insurance": 0.02,
        },
        "Turing Speeder": {
            "velocity": 150.0,
            "base_cost": 1,
            "living_cost": 4,
            "insurance": 0.3,
        },
        "VX-A3 Slingshot": {
            "velocity": 7e3,
            "base_cost": 1000,
            "living_cost": 17,
            "insurance": 200,
        },
        "Deep Space 10 Fusion Shuttle": {
            "velocity": 5e4,
            "base_cost": 20000,
            "living_cost": 20,
            "insurance": 1000,
        },
        "Gen 1 Warper": {
            "velocity": 2e5,
            "base_cost": 150000,
            "living_cost": 200,
            "insurance": 10000,
        },
    }
    airlines = {
        "SolarFlairways": 1.0,
        "Galactinomical": 0.6,
        "Kepler Shuttles": 0.8,
        "Air Zeta": 1.2,
        "Carrington Luxe": 1.5,
        "Beltrans AG": 0.4,
    }
    journeys = []
    print(f"Transports: {target_transports}", flush=True)
    for airline in target_airlines:
        for transport in target_transports:
            if airline == "Galactinomical" or airline == "Beltrans AG":
                if (
                    transport == "Gen 1 Warper"
                    or transport == "Deep Space 10 Fusion Shuttle"
                    or transport == "VX-A3 Slingshot"
                ):
                    continue
            cost_modifier = airlines[airline]
            final_cost, time_taken = travel_costs(
                distance, transports, transport, cost_modifier, cryo
            )
            if (max_cost != 0 and final_cost > max_cost) or (
                max_time != 0 and time_taken > max_time
            ):
                continue
            p_survival = survival(
                distance, time_taken, transport, transports[transport]["velocity"], cryo
            )
            journey = {
                "source_planet": source_planet,
                "destination_planet": destination_planet,
                "airline": airline,
                "final_cost": final_cost,
                "airline_markup": cost_modifier,
                "transport": transport,
                "time_taken": time_taken,
                "base_cost": transports[transport]["base_cost"],
                "living_cost": transports[transport]["living_cost"],
                "insurance": transports[transport]["insurance"],
                "survival": p_survival,
            }
            journeys.append(journey)
    return pd.DataFrame(journeys)
