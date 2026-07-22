# App For GitOps

This repository contains the application side of the RKE2 GitOps portfolio
project.

The application demonstrates:

- a small Node.js service;
- unit tests;
- Docker image build;
- Trivy image scanning;
- GHCR image publishing;
- Jenkins-driven GitOps tag updates.

## Repository Role

| Repository | Responsibility |
| --- | --- |
| `app-for-gitops` | Application source code, tests, Dockerfile, Jenkinsfile and CI scripts |
| `rke2-gitops` | Kubernetes manifests, Argo CD applications, values files and documentation |
| `reusable-helm-charts` | Reusable Helm chart source shared by GitOps projects |

## Phase Status

Current phase: Phase 3 - demo application and Docker image preparation.

The basic Node.js service, tests and Dockerfile exist. Jenkins is still a later
phase.

This repository does not contain Helm chart source or Kubernetes desired state.
The reusable generic chart lives in `reusable-helm-charts`, while deployment
values and Argo CD Application manifests live in `rke2-gitops`.

## Security Rule

No real secret belongs in this repository.

Do not commit:

- GitHub tokens;
- GHCR tokens;
- Jenkins credentials;
- `.env` files with real values;
- SSH private keys;
- kubeconfig files.
