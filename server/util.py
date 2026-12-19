
import numpy as np
import json
import pickle
import os

__locations = None
__data_columns = None
__model = None

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ARTIFACTS_DIR = os.path.join(BASE_DIR, "artifacts")


def get_estimated_price(location, sqft, bhk, bath):
    loc_index = __data_columns.index(location.lower()) if location.lower() in __data_columns else -1

    x = np.zeros(len(__data_columns))
    x[0] = sqft
    x[1] = bath
    x[2] = bhk

    if loc_index >= 0:
        x[loc_index] = 1

    return round(__model.predict([x])[0])


def get_location_names():
    return __locations


def load_saved_artifacts():
    print("Loading saved artifacts...")

    global __data_columns
    global __locations
    global __model

    with open(os.path.join(ARTIFACTS_DIR, "columns.json"), "r") as f:
        __data_columns = json.load(f)["data_columns"]
        __locations = __data_columns[3:]

    with open(os.path.join(ARTIFACTS_DIR, "banglore_home_price_model.pickle"), "rb") as f:
        __model = pickle.load(f)

    print("Loading saved artifacts...done")


if __name__ == "__main__":
    load_saved_artifacts()
    print(get_location_names())
