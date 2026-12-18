import { API_URL } from "$lib"

export interface Task {
    id: string
    progress: number
    status: string
    label: string
}

export type TaskType = 'scan-folder' | 'upload' | 'prune-songs' | 'prune-assets'

class Tasks {
    running = $state<Task[]>([])

    /** Follows a server task over SSE until it finishes */
    track = (taskType: TaskType, id: string, label: string) => {
        this.running.push({ id, progress: 0, status: 'started', label })

        const events = new EventSource(`${API_URL}/tasks/${taskType}/${id}`)

        events.onmessage = (event) => {
            const data = JSON.parse(String(event.data).replace('data: ', ''))

            // entries of `running` are reactive proxies, so mutating one updates the list
            const task = this.running.find((t) => t.id === id)
            if (!task) return

            task.status = data.status

            switch (data.status) {
                case 'running':
                    task.progress = data.progress
                    break

                case 'done':
                    events.close()
                    setTimeout(() => this.remove(id), 3000)
                    break

                case 'failed':
                    events.close()
                    break
            }
        }
    }

    remove = (id: string) => {
        this.running = this.running.filter((t) => t.id !== id)
    }
}

export const tasks = new Tasks()
