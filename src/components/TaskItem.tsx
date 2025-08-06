import React from 'react'

export type Task = {
    id: number
    text: string
    completed: boolean
}

type TaskItemProps = {
    task: Task
    onToggle: (id: number) => void
    onDelete: (id: number) => void
}
  

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <li>
      <label style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        {task.text}
      </label>
      <button onClick={() => onDelete(task.id)} aria-label={`delete-${task.id}`}>
        ❌
      </button>
    </li>
  )
}

export default TaskItem
