import express from "express";
import cors from "cors";
// server.js
// use cors to allow requests from frontend
const app = express();
app.use(cors());
app.use(express.json());
import authRoutes from "./routes/authRoutes.js";
app.use(authRoutes);
export function createApp() {
    return app;
}   

//listen on port 4000
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} Updated`));