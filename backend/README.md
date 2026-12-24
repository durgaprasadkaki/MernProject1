# Backend setup

## Local development

1. Copy `.env.example` to `.env`.
2. Replace the `MONGODB_URI` placeholder with the connection string from MongoDB Atlas.
3. From this directory, install dependencies and start the API:

   ```powershell
   npm install
   npm start
   ```

Create a database user in Atlas and allow the machine running the backend in Atlas Network Access. If the password contains reserved URI characters, URL-encode them in the connection string.

The real `.env` file is ignored by Git. Never commit Atlas credentials.

## Deployment

Set `MONGODB_URI` in the deployment platform's environment-variable settings; set `PORT` only if the platform does not provide it automatically. Set the backend root directory to `backend` and use `npm start` as the start command. Ensure Atlas Network Access permits connections from the deployed backend.
