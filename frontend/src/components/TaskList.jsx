// TaskList.jsx
import React from 'react';
// TaskList component to display a list of tasks with loading and error handling    
export default function TaskList({tasks, loading, error}) {
    const [index, setIndex] = React.useState(0);
  if (loading) {
    return <p>Loading tasks...</p>;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }
  if (tasks.length === 0) {
    return <p>No tasks available.</p>;
  }
  const visible = Array.from({ length: 3 }, (_, i) => tasks[(index + i) % tasks.length]); 
  return (
    <ul>
      {visible.map((task,i) => (
        <li key={index + i}>
          <h2>{task.title}</h2>
          <p>{task.description}</p>
        </li>
      ))}
      <button onClick={() => setIndex((index + 1) % tasks.length)}>Next</button>        
    </ul>
  );
}
