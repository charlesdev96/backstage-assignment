import os
import socket
from flask import Flask, jsonify, Response

app = Flask(__name__)
APP_NAME = "${{ values.app_name }}"

@app.get("/healthz")
def healthz():
    return jsonify(status="ok"), 200

@app.get("/api/v1/info")
def info():
    return jsonify(
        service=APP_NAME,
        hostname=socket.gethostname(),
        message="Hello from your platform-generated Python service",
    )

@app.get("/metrics")
def metrics():
    body = (
        "# HELP app_up Whether the application is running\n"
        "# TYPE app_up gauge\n"
        "app_up 1\n"
    )
    return Response(body, mimetype="text/plain; version=0.0.4; charset=utf-8")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "3000")))
