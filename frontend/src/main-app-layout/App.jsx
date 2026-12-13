import {useState} from 'react'
import {useEffect} from 'react'
import {getTasks} from '../services/taskServices.js'

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setError] = useState(null);
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        setError(error.message || "An error occurred while fetching tasks.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchTasks();
  }, []);
    const renderTasks = () => {
      if (loading) {
        return <p>Loading tasks...</p>;
      }
      if (err) {
        return <p>Error: {err}</p>;
      }
      if (tasks.length === 0) {
        return <p>No tasks available.</p>;
      }
      return (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      );
    };  
  return (
    <>
      <section id="Task Manager">
        <div>
          <h1>
            Task Manager
          </h1>
        </div>
      </section>
      {renderTasks()}
    </>
  )
}

export default App
