import express from "express";
import cors from "cors";
import { AnalyzeTask } from "./schema.js";
export function createApp(AnalyzeTask){
    const app = express();
    app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
    // get method
    app.get("GET/api/tasks", (_req, res) => res.json({ ok: true }));

    //create method
    app.post("POST/api/tasks", async (req, res, next) => {
        const parsed_task = AnalyzeTask.safeParse(req.body);
        if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });
        try {
        const task = await analyze(parsed_task.data.text);
        } catch (err) {
        next(err);
        }
        
    });
    //update method
    app.put("PUT/api/tasks/id:", async (req, res, next) => {
        console.log(req.body);
	    res.send("Data Recieved Successfully!");
    });
    //delete method
    app.delete("DELETE/api/tasks/id:", async (req: Request<{ id: string }>, res) => {
        if (!UUID.test(req.params.id)) return res.status(404).json({ error: "not found" });
        const { rowCount } = await pool.query("DELETE FROM pages WHERE id = $1", [req.params.id]);
        if (!rowCount) return res.status(404).json({ error: "not found" });
        res.status(204).end();
        
    });
    //patch method  
    app.patch("PETCH/api/tasks/id:/toggle", async (req: Request<{ id: string }>, res) => {
        
    });

    app.use((err, _req, res, _next) => {
        if (err instanceof error) return res.status(err.status).json({ error: err.message });
        console.error(err);
        res.status(500).json({ error: "Something went wrong" });
    });
    return app;
}