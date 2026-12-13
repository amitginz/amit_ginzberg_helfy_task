
const url = "http://localhost:4000/api/tasks";


export async function getTasks() {
    const response = await fetch(url);  
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
}

