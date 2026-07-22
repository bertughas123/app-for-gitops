# Repository Scope

`app-for-gitops` is the application repository.

It answers:

```text
What should be built, tested, scanned and packaged as a container image?
```

It does not answer:

```text
Which image tag should be deployed to Kubernetes?
```

That deployment decision belongs to the `rke2-gitops` repository.

It also does not answer:

```text
Which reusable Helm templates should be shared by multiple projects?
```

That chart source belongs to the `reusable-helm-charts` repository.

## Current Tree

```text
app-for-gitops/
├── README.md
├── .gitignore
├── .dockerignore
├── Dockerfile
├── package.json
├── src/
│   ├── app.js
│   └── server.js
├── test/
│   └── app.test.js
└── docs/
    └── repository-scope.md
```

## Current Boundary

This repository owns:

- application source code;
- unit tests;
- Dockerfile;
- future CI scripts.

It does not own:

- Kubernetes manifests;
- Argo CD Applications;
- environment values;
- reusable Helm chart templates;
- Jenkins credentials;
- GitHub or GHCR tokens.
