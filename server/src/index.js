import { createApp } from "./app.js";
//backend server must run on port 4000
const port = Number(process.env.PORT) || 4000;
const provider = process.env.LLM_PROVIDER || "mock";
    createApp().listen(port, () =>
    console.log(`API on http://localhost:${port}`),
);
