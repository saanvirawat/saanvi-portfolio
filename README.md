# Saanvi Rawat Portfolio

Production-ready full-stack portfolio for Saanvi Rawat, an MCA student and aspiring Full-Stack and Cloud Developer.

## Tech Stack

- Frontend: React, React Router, Tailwind CSS, Framer Motion, Vite
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Deployment: Vercel frontend, Render backend, MongoDB Atlas database

## Project Structure

```text
portfolio/
├── frontend/
├── backend/
└── README.md
```

## Local Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Set `MONGODB_URI` in `.env` before running seed or server.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal.

## Environment Variables

Backend:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/saanvi-portfolio
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Frontend:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_GITHUB_URL=https://github.com/
VITE_LINKEDIN_URL=https://www.linkedin.com/
```

## Deployment

### Frontend on Vercel

1. Import `frontend` as the project root.
2. Add `VITE_API_BASE_URL` with your Render backend URL.
3. Build command: `npm run build`
4. Output directory: `dist`

### Backend on Render

1. Create a new Web Service using `backend` as the root directory.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add `MONGODB_URI`, `CLIENT_URL`, and `NODE_ENV=production`.

### MongoDB Atlas

1. Create a cluster.
2. Add a database user.
3. Allow network access for your deployment host.
4. Use the connection string as `MONGODB_URI`.

## API

- `GET /api/projects` returns portfolio projects.
- `POST /api/contact` stores a contact form submission.

## Notes

- Add the actual resume PDF at `frontend/public/Saanvi_Rawat_Resume.pdf`.
- Replace placeholder GitHub and LinkedIn URLs in frontend environment variables.
- Project image placeholders are generated UI panels and can be replaced with real screenshots.
