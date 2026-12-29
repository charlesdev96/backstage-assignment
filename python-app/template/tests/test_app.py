from app import app


def test_health_endpoint_returns_ok():
    client = app.test_client()
    response = client.get("/healthz")
    assert response.status_code == 200
    assert response.get_json() == {"status": "ok"}


def test_info_endpoint_identifies_service():
    client = app.test_client()
    response = client.get("/api/v1/info")
    assert response.status_code == 200
    assert response.get_json()["service"] == "${{ values.app_name }}"


def test_metrics_endpoint_exposes_app_up():
    client = app.test_client()
    response = client.get("/metrics")
    assert response.status_code == 200
    assert "app_up 1" in response.text
