import express from "express";
const router = express.Router();
let id_counter = 1;
const tasks = []
//get method
router.get("/api/tasks", (_req, res) => {
    res.json(tasks);
});
//create method
router.post("/api/tasks", (req, res) => {
    const { title, description = "", priority } = req.body || {};
    if ( typeof title !== 'string' || !title.trim() ) {
        return res.status(400).json({ error: 'title is required' });
    }
    if (priority && !['low', 'medium', 'high'].includes(priority)) {
        return res.status(400).json({ error: 'Invalid priority value' });
    }
    if (typeof description !== 'string') {
        return res.status(400).json({ error: 'description must be a string' });
    }
    const newTask = { id: id_counter++, title, description, createdAt: new Date(), priority: priority || 'medium', completed: false };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

//delete method
     router.delete("/api/tasks/:id", async (req, res, next) => {
       const id = Number(req.params.id);
       const locatedTask = tasks.findIndex(task => task.id === id);
       if (locatedTask === -1) {
         return res.status(404).json({ error: "Task not found" });
       }
         tasks.splice(locatedTask, 1);     
         res.status(204).send(); // No content 
});

//toggle method
router.patch("/api/tasks/:id/toggle", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    task.completed = !task.completed;
    res.json(task);
});

//put method
router.put("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    const { title, description = "", priority, completed } = req.body || {};
    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({ error: 'title is required' });
    }
    if (priority && !['low', 'medium', 'high'].includes(priority)) {
        return res.status(400).json({ error: 'Invalid priority value' });
    }
    if (typeof description !== 'string') {
        return res.status(400).json({ error: 'description must be a string' });
    }
    if (completed !== undefined && typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'completed must be a boolean' });
    }
    task.title = title;
    task.description = description;
    task.priority = priority || 'medium';
    if (completed !== undefined){
        task.completed = completed;
    } 
    res.json(task);
});
export default router;