# Deadline Dashboard

Static dashboard files and Cloudflare Pages Functions for task CRUD. The API
stores tasks and subtasks in Cloudflare D1.

## Deploy from GitHub

1. Push this project root to a GitHub repository.
2. In Cloudflare, create a D1 database named `deadline-db` and copy its database
   ID.
3. Replace `REPLACE_WITH_D1_DATABASE_ID` in `wrangler.toml` with that ID.
4. Apply the initial migration to the remote database:

   ```sh
   npx wrangler d1 migrations apply deadline-db --remote
   ```

5. In Cloudflare, create a Pages project connected to the GitHub repository.
   Leave the build command empty and set the build output directory to `.`.
   The `functions/` directory is deployed as Pages Functions.
6. Every push to the connected branch triggers a new deployment. Open the
   deployed site over HTTPS; the task API is served from `/api/tasks`.

GitHub Pages can serve the static HTML/CSS/JavaScript, but it cannot run these
Cloudflare Pages Functions or bind the D1 database. Deploy this project through
Cloudflare Pages with the GitHub repository as its source.

## Local development

After replacing the D1 database ID, install Wrangler or run it through `npx`:

```sh
npx wrangler d1 migrations apply deadline-db --local
npx wrangler pages dev .
```

Do not open `dashboard.html` directly with a `file://` URL: the API routes only
work through the Pages development server or a deployed Pages site.
