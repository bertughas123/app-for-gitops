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

## Planned Future Tree

The full application tree is not created in Phase 0. Later phases will add it
gradually.

Target shape:

```text
app-for-gitops/
├── README.md
├── .gitignore
├── .dockerignore
├── Dockerfile
├── Jenkinsfile
├── package.json
├── src/
├── tests/
└── scripts/
```

## Phase 0 Boundary

Phase 0 creates only:

```text
app-for-gitops/
├── README.md
├── .gitignore
└── docs/
    └── repository-scope.md
```

No application code, image build file, Jenkins credential or GitHub token is
created in Phase 0.
