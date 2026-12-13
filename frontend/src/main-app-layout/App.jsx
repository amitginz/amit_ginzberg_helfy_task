import {useState} from 'react'
import {useEffect} from 'react'
import {getTasks} from '../services/taskServices.js'
import TaskList from '../components/TaskList.jsx' 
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
  return (
    <>
      <section id="Task Manager">
        <div>
          <h1>
            Task Manager
          </h1>
        </div>
      </section>
      {<TaskList tasks={tasks} loading={loading} error={err} />}
    </>
  )
}

export default App
