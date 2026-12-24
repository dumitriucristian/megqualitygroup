# MEG Quality Group

Next.js 16.5.3 website for MEG Quality Group and its two brands. The production image uses the root `Dockerfile` and Next.js standalone output.

## Deploy to Railway

1. Create a separate Railway service for `dumitriucristian/megqualitygroup`, using its `main` branch. Do not replace the existing `megquality` service, which deploys from `dumitriucristian/megquality`. Set the service root directory to the repository root.
2. Railway detects the root `Dockerfile` automatically. No custom build or start command is needed.
3. Generate a Railway domain for the service. The container listens on Railway's injected `PORT` and on `0.0.0.0`.
4. In the service settings, set the HTTP healthcheck path to `/api/health`. No environment variables or database are needed.
5. After deployment, check the homepage, `/brands/meg-quality`, `/brands/eco-solutions`, and `/contact`.

The website has no required environment variables or database. It links visitors to the separate MEG Quality and MEG EcoSolutions websites. The contact page sends group enquiries through a `mailto:` link; it does not submit to a backend.

## Local production check

```bash
docker compose up --build -d
curl http://localhost:3000/api/health
```

The legacy HTML mockups at the repository root are reference material. The live application is in `app/`, `components/`, and `public/brands/`.
