// TaskForm.jsx
// TaskForm component to handle task creation and editing
export default function TaskForm({ onSubmit, task }) {
    function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const taskData = {
            title: formData.get('title'),
            description: formData.get('description'),
        priority: formData.get('priority')
        };
        onSubmit(taskData);
        event.target.reset();
    }

    return <form onSubmit={handleSubmit}>
        
        <input type="text" name="title" placeholder="Task Title" required defaultValue={task?.title}/>
        <textarea name="description" placeholder="Task Description" defaultValue={task?.description}/>
        <select name="priority" defaultValue={task?.priority ?? 'medium'}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
        <button type="submit">Add Task</button>
    </form>
}