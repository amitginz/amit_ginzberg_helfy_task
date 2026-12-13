import {useState} from 'react'
import {useEffect} from 'react'
import {getTasks} from '../services/taskServices.js'
import TaskList from '../components/TaskList.jsx' 
import {createTask} from '../services/taskServices.js'
import {updateTask} from '../services/taskServices.js'
import TaskForm from '../components/TaskForm.jsx'
import {deleteTask,toggleTaskCompletion} from '../services/taskServices.js'
function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setError] = useState(null);
  const [editing, setEditing] = useState(null);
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
  async function handleDeleteTask(id) {
    try {
      await deleteTask(id);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    } catch (error) {
      setError(error.message || "An error occurred while deleting the task.");
    }
  }
  async function handleToggleTaskCompletion(id) {
    try {
      const updatedTask = await toggleTaskCompletion(id);
      setTasks(prevTasks => prevTasks.map(task => task.id === id ? updatedTask : task));
    } catch (error) {
      setError(error.message || "An error occurred while toggling task completion.");
    }
  }   

  async function handleCreate(data) {
    try {
      const newTask = await createTask(data);
      setTasks(prevTasks => [...prevTasks, newTask]);
    } catch (error) {
      setError(error.message || "An error occurred while creating the task.");
    }
  }
  async function handleUpdate(id, updatedData) {
    try {
      const updatedTask = await updateTask(id, updatedData);
      setTasks(prevTasks => prevTasks.map(task => task.id === id ? updatedTask : task));
    } catch (error) {
      setError(error.message || "An error occurred while updating the task.");
    }
  } 

  return (
    <>
      <section id="Task Manager">
        <div>
          <h1>
            Task Manager
          </h1>
        </div>
      </section>
      <TaskForm key={editing ? editing.id : 'new'} task={editing} onSubmit={editing ? (data) => { handleUpdate(editing.id, data); setEditing(null); } : handleCreate} />
      {<TaskList tasks={tasks} loading={loading} error={err} onDelete={handleDeleteTask} onToggleCompletion={handleToggleTaskCompletion} onEdit={setEditing} />}
    </>
  )
}

export default App
