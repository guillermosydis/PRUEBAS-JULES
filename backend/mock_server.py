from flask import Flask, jsonify, request, Response
import time
import json
import random

app = Flask(__name__)

# Mock Database
users = [
    {"id": 1, "name": "Admin User", "email": "admin@weather.corp", "role": "ADMIN", "preferredUnits": "Celsius", "alertThreshold": 35.0},
    {"id": 2, "name": "John Doe", "email": "john@weather.corp", "role": "USER", "preferredUnits": "Celsius", "alertThreshold": 30.0}
]

def get_mock_weather():
    return {
        "temperature": round(20 + random.random() * 10, 1),
        "humidity": round(40 + random.random() * 20, 1),
        "windSpeed": round(10 + random.random() * 15, 1),
        "uvIndex": random.randint(1, 11),
        "description": "Soleado",
        "icon": "sunny",
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ")
    }

@app.route('/api/weather/latest', methods=['GET'])
@app.route('/api/weather/current', methods=['GET'])
def get_latest():
    return jsonify(get_mock_weather())

@app.route('/api/weather/stream')
def stream():
    def event_stream():
        while True:
            data = json.dumps(get_mock_weather())
            yield f"data: {data}\n\n"
            time.sleep(5)
    return Response(event_stream(), mimetype="text/event-stream")

@app.route('/api/users', methods=['GET'])
def get_users():
    return jsonify(users)

@app.route('/api/users', methods=['POST'])
def create_user():
    user = request.json
    user['id'] = len(users) + 1
    users.append(user)
    return jsonify(user), 201

@app.route('/api/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    user_data = request.json
    for user in users:
        if user['id'] == user_id:
            user.update(user_data)
            return jsonify(user)
    return jsonify({"error": "User not found"}), 404

@app.route('/api/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    global users
    users = [u for u in users if u['id'] != user_id]
    return '', 204

@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

if __name__ == '__main__':
    app.run(port=8080)
