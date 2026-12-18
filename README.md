# NC News API

A RESTful API for a Reddit-style news site, built to practise full-stack development fundamentals. Users can read articles by topic, vote on articles and comments, and post or delete comments.

Built with **Node.js, Express and PostgreSQL**, developed test-first (TDD) with **Jest and Supertest**.

- **Live API:** [https://nc-news-api-aez1.onrender.com](https://nc-news-api-aez1.onrender.com/)
  (free hosting, so the first request after a while can take ~30 seconds to wake up)
- **Frontend repository:** https://github.com/smilingdogjpeg/nc-news-fe
- **Live site:** https://northcoders-news-online.netlify.app/

## Endpoints

`GET /api` returns full documentation for every endpoint as JSON (see [`endpoints.json`](./endpoints.json)).

| Method | Endpoint | Description |
| :-- | :-- | :-- |
| GET | `/api` | Documentation for every endpoint |
| GET | `/api/topics` | All topics |
| GET | `/api/users` | All users |
| GET | `/api/articles` | All articles, each with a `comment_count`. Queries: `topic`, `sort_by`, `order` |
| GET | `/api/articles/:article_id` | A single article, including its `body` and `comment_count` |
| PATCH | `/api/articles/:article_id` | Change an article's votes: `{ "inc_votes": 1 }` |
| GET | `/api/articles/:article_id/comments` | An article's comments, newest first |
| POST | `/api/articles/:article_id/comments` | Add a comment: `{ "username": "...", "body": "..." }` |
| PATCH | `/api/comments/:comment_id` | Change a comment's votes: `{ "inc_votes": -1 }` |
| DELETE | `/api/comments/:comment_id` | Delete a comment (responds 204 with no body) |

### Queries for `GET /api/articles`

| Query | Values | Default |
| :-- | :-- | :-- |
| `topic` | any existing topic slug, e.g. `mitch` | all topics |
| `sort_by` | `article_id`, `title`, `topic`, `author`, `created_at`, `votes`, `comment_count` | `created_at` |
| `order` | `asc`, `desc` | `desc` |

### Errors

Errors respond with a JSON body of `{ "msg": "..." }`:

- **400 Bad Request:** the request is malformed, e.g. `/api/articles/two`, `{ "inc_votes": "cat" }`, a missing comment `body`, or an unknown `sort_by` / `order`.
- **404 Not Found:** the request is well-formed but the thing doesn't exist, e.g. `/api/articles/1000`, `?topic=not-a-topic`, an unknown username, or a route that doesn't exist.

## Running it locally

**Requirements:** Node.js v20 or higher (developed on v24) and PostgreSQL 14 or higher.

1. **Clone and install:**
   ```bash
   git clone https://github.com/smilingdogjpeg/nc-news.git
   cd nc-news
   npm install
   ```

2. **Create two environment files** in the project root. They are gitignored, so they are never committed:
   ```bash
   # .env.development
   PGDATABASE=nc_news

   # .env.test
   PGDATABASE=nc_news_test
   ```
   If your Postgres user has a password (common on Linux), add `PGPASSWORD=your-password` to both files.

3. **Create and seed the databases:**
   ```bash
   npm run setup-dbs   # creates nc_news and nc_news_test
   npm run seed        # fills nc_news with development data
   ```

4. **Run the tests, or start the server:**
   ```bash
   npm test            # runs against nc_news_test, reseeded before each test
   npm start           # API at http://localhost:9090/api
   ```

### How environments work

`db/connection.js` chooses the database from `NODE_ENV`:

| `NODE_ENV` | Set by | Database |
| :-- | :-- | :-- |
| `test` | Jest, automatically | `PGDATABASE` from `.env.test` |
| `development` (default) | nothing set | `PGDATABASE` from `.env.development` |
| `production` | the host (Render) | `DATABASE_URL` from the host's settings |

If neither `PGDATABASE` nor `DATABASE_URL` is set, the app refuses to start instead of connecting to an unexpected database.

## Revisiting this project

I built this API on the Northcoders bootcamp in 2025 and came back to it recently to refresh my knowldge by applying tutor feedback.

The test suite looked green, but a stray `describe.only` meant only 3 of my 20 tests were actually running, and a typo'd URL (/api/aritcles) meant three 404 tests hit the catch-all route instead of the endpoint, incorrectly passing their tests. I wrote tests covering every item in the feedback first, then fixed each endpoint until they passed. Along the way I:

- added error-handling middleware, so missing resources return a 404 instead of a 500;
- added a topic filter, `comment_count` on single articles, and validation for queries and request bodies;
- used the git history to understand inherited code before changing it, e.g. a duplicate database pool left over from the project template;
- removed dead code and leftover debug logging.

## How I built this

I wrote the original project on the Northcoders course, starting from their template. Alongside using Claude to quiz me on the fundamentals, I worked through tutor feedback and wrote the test specification and this documentation draft, and I wrote the fixes to the API myself, test by test.

## Tech stack

- **Runtime and framework:** Node.js, Express
- **Database:** PostgreSQL, using `pg` and `pg-format`
- **Testing:** Jest, Supertest, jest-sorted
- **Hosting:** Render (API) and a hosted PostgreSQL database
