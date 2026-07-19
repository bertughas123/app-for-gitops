# App For GitOps

This repository will contain the application side of the RKE2 GitOps portfolio
project.

The application will later demonstrate:

- a small Node.js service;
- unit tests and linting;
- Docker image build;
- Trivy image scanning;
- GHCR image publishing;
- Jenkins-driven GitOps tag updates.

## Repository Role

| Repository | Responsibility |
| --- | --- |
| `app-for-gitops` | Application source code, tests, Dockerfile, Jenkinsfile and CI scripts |
| `rke2-gitops` | Kubernetes manifests, Argo CD applications, Helm chart, values files and documentation |

## Phase Status

Current phase: Phase 0 - preparation and decisions.

No application code is created in this phase. The actual service, Dockerfile and
Jenkinsfile will be added in a later phase.

## Security Rule

No real secret belongs in this repository.

Do not commit:

- GitHub tokens;
- GHCR tokens;
- Jenkins credentials;
- `.env` files with real values;
- SSH private keys;
- kubeconfig files.
