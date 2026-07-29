# Artisan Finder — Frontend (Next.js App Router + Tailwind)

## 1. Install dependencies
```bash
cd frontend
npm install
```

## 2. Configure environment
```bash
cp .env.example .env.local
# point NEXT_PUBLIC_API_URL at your running backend, e.g. http://localhost:5000
```

## 3. Run the dev server
```bash
npm run dev
```
Visit `http://localhost:3000`.

## Pages

| Route                    | Description                                   |
|---------------------------|------------------------------------------------|
| `/`                        | Landing page — hero search, trade categories   |
| `/search`                  | Filterable artisan search results              |
| `/artisan/[id]`            | Artisan profile + booking request form         |
| `/login`, `/register`      | Auth pages (customer or artisan sign-up)        |
| `/customer-dashboard`      | Customer's bookings + cancel                    |
| `/artisan-dashboard`       | Artisan's incoming requests, accept/decline/complete |

## Notes
- Auth state (JWT + user) is stored in `localStorage` via `AuthContext` and attached automatically to protected API calls.
- Colors: primary `#047857` (emerald-700), accent `#F59E0B` (amber-500), background `#F9FAFB`, matching the design spec.
- Deploy to Vercel: connect the `frontend/` folder as the project root and set `NEXT_PUBLIC_API_URL` as an environment variable pointing at your deployed backend (Railway/Render).
