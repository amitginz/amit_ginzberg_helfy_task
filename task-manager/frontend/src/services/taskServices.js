
const url = "http://localhost:4000/api/tasks";


export async function getTasks() {
    const response = await fetch(url);  
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
}

export async function createTask(task) {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(task),
    });
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
}

export async function updateTask(id, updatedTask) {
    const response = await fetch(`${url}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedTask),
    });
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
}

export async function deleteTask(id) {
    const response = await fetch(`${url}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.status === 204; // Return true if deletion was successful
}

export async function toggleTaskCompletion(id) {
    const response = await fetch(`${url}/${id}/toggle`, {
        method: 'PATCH',
    });
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    } 
    return await response.json(); // Return the updated task
}