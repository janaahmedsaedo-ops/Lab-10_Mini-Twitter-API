# Mini-Twitter API – Lab 10 (Docker, Railway, GitHub Actions)

Express + MongoDB (Mongoose) REST API, packaged with Docker, tested and checked by GitHub Actions,
and deployed on Railway.

**Live URL:** https://resilient-youth-production-a04e5f46.up.railway.app (try `/api/health` and `/posts`)

## Endpoints
`GET /api/health` · `GET/POST /posts` · `GET/PUT/DELETE /posts/:id` · `GET/POST /posts/:postId/comments` · `PUT/DELETE /posts/:postId/comments/:commentId`

## Configuration (environment variables)
| Variable | Meaning | Default |
|---|---|---|
| `PORT` | port the server listens on (Railway sets it) | 5000 |
| `MONGO_URI` | MongoDB connection string (required) | – |
| `CLIENT_URL` | frontend origin allowed by CORS | `*` |

## Run with Docker
```
docker build -t first-time .
docker run -p 5000:5000 --env-file .env first-time
```
## Run API + MongoDB together (Docker Compose)
```
docker compose up --build
```
## Tests
```
npm ci
npm test
```
GitHub Actions (`.github/workflows/ci.yml`) runs `npm ci`, `npm test` and `docker build` on every push to `main`.
Railway's **Wait for CI** option only deploys commits whose workflow passed.
