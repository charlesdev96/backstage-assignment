# ${{ values.app_name }}

${{ values.description }}

## Endpoints

| Method | Path | Returns |
|---|---|---|
| GET | `/healthz` | `{"status": "ok"}`, used as a health check |
| GET | `/api/v1/info` | Service name, hostname and a message |
| GET | `/metrics` | `app_up` gauge in Prometheus text format |

Example response from `/api/v1/info`:

```json
{
  "service": "${{ values.app_name }}",
  "hostname": "example-host",
  "message": "Hello from your platform-generated Python service"
}
```

## Tech stack

- **App:** Python 3.12, Flask, Gunicorn, listening on port 3000
- **Container image:** `ghcr.io/${{ values.repo_owner | lower }}/${{ values.app_name }}`
- **CI/CD:** GitHub Actions

## Run locally

```bash
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
python app.py
```

Then open <http://localhost:3000/api/v1/info>.

## Test

```bash
python -m pytest -q
```

## Run with Docker

```bash
docker build -t ${{ values.app_name }}:local .
docker run --rm -p 3000:3000 ${{ values.app_name }}:local
```

## CI/CD

Pushes and pull requests targeting `main` run the tests. After the tests pass on a push to `main`, the workflow builds the Docker image and publishes it to GitHub Container Registry (GHCR), tagged with the first seven characters of the commit SHA and `latest`.

The workflow signs in to GHCR with an Actions secret named `GITOP_TOKEN`. Create it once as an organisation secret (available to public repositories), or add it to this repository. It must hold a GitHub personal access token (classic) with the `write:packages` scope. The name cannot start with `GITHUB_` because GitHub reserves that prefix. No Docker Hub credentials are required.

This template does not deploy the service to a runtime environment.

## Ownership

| Field | Value |
|---|---|
| Owner | `${{ values.owner }}` |
| Lifecycle | `experimental` |
| Repository | [${{ values.repo_owner }}/${{ values.app_name }}](https://github.com/${{ values.repo_owner }}/${{ values.app_name }}) |
