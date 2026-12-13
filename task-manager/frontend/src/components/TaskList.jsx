// TaskList.jsx
import '../styles/taskList.css'
import React from 'react';
// TaskList component to display a list of tasks with loading and error handling    
export default function TaskList({tasks, loading, error, onDelete, onToggleCompletion, onEdit}) {
    const [index, setIndex] = React.useState(0);
    const [direction, setDirection] = React.useState(0);
  if (loading) {
    return <p>Loading tasks...</p>;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }
  if (tasks.length === 0) {
    return <p>No tasks available.</p>;
  }
// Calculate the visible tasks based on the current index and direction for carousel-like navigation
  const visible = Array.from({ length: 3 }, (_, i) => tasks[(index + i) % tasks.length]); 
  // Render the task list with navigation buttons and task actions
  return (
    <div className="viewport">
      <ul className={`track ${direction}`} key={index}>
        {visible.map((task, i) => (
          <li className="card" key={index + i}>
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <button onClick={() => onDelete(task.id)}>Delete</button>
            <button onClick={() => onToggleCompletion(task.id)}>
              {task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
            </button>
            <button onClick={() => onEdit(task)}>Edit</button>
          </li>
        ))}
      </ul>
      <button
        onClick={() => {
          setDirection('prev');
          setIndex((index - 1 + tasks.length) % tasks.length);
        }}
      >
        Previous
      </button>
      <button
        onClick={() => {
          setDirection('next');
          setIndex((index + 1) % tasks.length);
        }}
      >
        Next
      </button>
    </div>
  );
   
 
}
