# TuneOnus Backend

Backend API for TuneOnus, prepared for deployment on Render.

## Folder Structure
```
api/
├── server.js          # Entry point
├── routes/            # Route definitions
├── controllers/       # Request handlers
├── package.json       # Dependencies and scripts
├── .env.example       # Example environment variables
└── README.md          # Documentation
```

## Local Development

1. Navigate to the api directory:
   ```bash
   cd api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Render Deployment

1. Create a new **Web Service** on Render.
2. Connect your GitHub repository.
3. In the setup, configure the following:
   - **Root Directory**: `api` (if you are deploying from a monorepo, specify `api` as the root)
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add Environment Variables on Render:
   - `PORT`: (Render will assign this automatically, but you can set it if needed)

## Frontend Example Fetch

Here is how you can fetch data from the backend in your frontend application:

```javascript
fetch("https://api.tuneonus.com/api/home")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error("Error:", error));
```
