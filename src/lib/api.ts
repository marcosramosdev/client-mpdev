import { createApiClient } from "shared/src/api-client";

// Set per environment in `.env` (see `.env.example`). Defaults to the local
// server. The frontend never imports server code — only the generated types in
// the `shared` package — so it builds and deploys on its own.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";

export const api = createApiClient(API_BASE_URL);

export default api.api;
