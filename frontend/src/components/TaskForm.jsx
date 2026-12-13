export default function TaskForm({ onSubmit }) {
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
        <input type="text" name="title" placeholder="Task Title" required />
        <textarea name="description" placeholder="Task Description" required />
        <select name="priority">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
        <button type="submit">Add Task</button>
    </form>
}