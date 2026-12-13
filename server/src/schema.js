import { z } from "zod";
// task model as described in the assignment


// What the client sends
export const AnalyzeTask = z.object({
  text: z.string().trim().min(0, "Please write at least 10 characters").max(4000),
});

export const task = z.object({
    id: z.integer(),
    title: z.string(),
    description: z.string(),
    completed: z.boolean(),
    createdAt: z.Date(),
    prority: z.enum({'low' , 'medium', 'high'})
})


