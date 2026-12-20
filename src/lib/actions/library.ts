import { API_URL } from "$lib"

export async function upload (formData: FormData){
    const response = await fetch(`${API_URL}/songs/upload`, {
        method: 'post',
        body: formData,
        credentials: 'include'
    })
    const data = await response.json() as {taskId: string}
    return data
}

export async function scan(){
    const response = await fetch(`${API_URL}/tasks/scan-folder`, {method: 'post', credentials: 'include'})
    const data = await response.json() as {taskId: string}
    return data
}

export async function prune(){
    const response = await fetch(`${API_URL}/tasks/prune`, {method: 'post', credentials: 'include'})
    const data = await response.json() as {taskId: string}
    return data
}