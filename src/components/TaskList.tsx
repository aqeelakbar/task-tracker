import React from 'react'
import TaskItem from './TaskItem'
import type { Task } from './TaskItem'


type TaskListProps = {
  tasks: Task[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggle, onDelete }) => {
  if (tasks.length === 0) {
    return <p>No tasks yet</p>
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
        />
    ))}
    </ul>
  )
}

export default TaskList
