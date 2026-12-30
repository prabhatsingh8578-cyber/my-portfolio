# AI Portfolio

A responsive React and Vite portfolio starter with a Gemini-powered chat assistant and a separate, API-only Express service. The sample profile lives in `src/data/profile.js`; update that file with your own background, skills, project details, links, and contact email before publishing.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and add a Gemini API key from Google AI Studio.
3. In one terminal, run `npm run server` to start the API.
4. In another terminal, run `npm run dev`, then open the local URL printed by Vite.

The API key is read only by the Express server. The Vite development server proxies `/api` requests to it. The Express service does not serve the frontend.

## Production

Build the frontend with `npm run build` and deploy the generated `dist` folder to a static hosting provider. Deploy the API separately with `npm start`. Set `GEMINI_API_KEY`, `PORT`, and `FRONTEND_ORIGIN` in the API environment; set `VITE_API_URL` to the API's base URL when building the frontend. `FRONTEND_ORIGIN` should be the deployed frontend's exact origin.
