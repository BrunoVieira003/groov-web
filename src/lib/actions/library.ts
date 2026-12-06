import { API_URL } from "$lib"

export async function upload (formData: FormData){
    console.log('upload', formData)
    const response = await fetch(`${API_URL}/songs/upload`, {
        method: 'post',
        body: formData
    })
    const data = await response.json() as {taskId: string}
    return data
}

export async function scan(){
    const response = await fetch(`${API_URL}/tasks/scan-folder`, {method: 'post'})
    const data = await response.json() as {taskId: string}
    return data
}

export async function prune(){
    const response = await fetch(`${API_URL}/tasks/prune`, {method: 'post'})
    const data = await response.json() as {taskId: string}
    return data
}