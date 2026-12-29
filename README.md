# Northstar Platform Engineering — Backstage Software Templates

This is a fresh assignment project for Northstar Digital Solutions. It contains two newly standardised Backstage Software Templates. The Python template is not the tutorial version: it has been rebuilt to follow the same conventions and developer experience as the Node.js template.

## Templates

| Template | Stack | Output |
|---|---|---|
| `nodejs-app/` | Node.js 22, Express 5 | Tested API, Docker image, GHCR CI/CD |
| `python-app/` | Python 3.12, Flask | Tested API, Docker image, GHCR CI/CD |

Both templates collect the same Backstage inputs: application name, description, Backstage owner and GitHub repository owner. Neither asks for an environment because this prototype does not deploy to separate runtime environments.

## Shared Golden Path

Both templates generate a repository with:

- A small HTTP API with `/healthz`, `/api/v1/info` and `/metrics` endpoints.
- Automated tests.
- A multi-stage Dockerfile that runs as a non-root user.
- One dynamically named GitHub Actions workflow: `<app-name>-cicd.yaml`.
- CI on pushes and pull requests targeting `main`.
- A publish job that runs only after tests pass on a push to `main`.
- A Docker image tagged with the seven-character commit SHA and `latest`, published to GHCR.
- A Backstage `catalog-info.yaml` and service README.
- TechDocs documentation (`mkdocs.yaml` and `docs/index.md`), shown in the **Docs** tab of the service in Backstage.

## Register templates in Backstage

1. Make this repository accessible to the Backstage instance.
2. Register each template descriptor in the catalog: `nodejs-app/template.yaml` and `python-app/template.yaml`.
3. Configure Backstage GitHub integration and Scaffolder actions `fetch:template`, `publish:github` and `catalog:register`.
4. Ensure the Backstage identity can create repositories under the `IDP-Portal-Udemy` GitHub organisation. To use another organisation, change `repoOwner` in both `template.yaml` files.
5. In Backstage, open **Create**, select either template, enter the requested details and run it.

## GHCR permissions

Generated workflows sign in to GHCR with an Actions secret named `GITOP_TOKEN`. Create it once as an organisation secret (available to public repositories) so every generated repository can use it. It must hold a GitHub personal access token (classic) with the `write:packages` scope. The name cannot start with `GITHUB_` because GitHub reserves that prefix. No Docker Hub token is needed. If images should be publicly pullable, set the package visibility to public in GitHub Packages settings.

## Scope and limitations

This assignment prototype creates a service repository and publishes its container image. It does not deploy to Kubernetes, ECS, a VM or another runtime. It does not include Helm, Argo CD or `values.yaml`. The `/metrics` endpoint is a minimal Prometheus-compatible example; a monitoring server, dashboards and alert rules are not provisioned by these templates.

The templates require validation inside the target Backstage instance because available Scaffolder actions, GitHub integration permissions and software-template syntax depend on that instance's configuration.
