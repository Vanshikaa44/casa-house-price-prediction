
from flask import Flask, request, jsonify, send_from_directory
from . import util
import os

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CLIENT_DIR = os.path.abspath(os.path.join(BASE_DIR, '..', 'client'))


@app.route('/')
def home():
    return send_from_directory(CLIENT_DIR, 'app.html')


@app.route('/<path:filename>')
def frontend_files(filename):
    return send_from_directory(CLIENT_DIR, filename)


@app.route('/get_location_names')
def get_location_names():
    return jsonify({'locations': util.get_location_names()})


@app.route('/predict_home_price', methods=['POST'])
def predict_home_price():
    total_sqft = float(request.form['total_sqft'])
    location = request.form['location']
    bhk = int(request.form['bhk'])
    bath = int(request.form['bath'])

    return jsonify({
        'estimated_price': util.get_estimated_price(
            location, total_sqft, bhk, bath
        )
    })


# Load model artifacts when the application starts
util.load_saved_artifacts()


if __name__ == '__main__':
    app.run(debug=True)
