import React, { useState } from 'react'

type AddTaskFormProps = {
  onAdd: (task: string) => void
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim() === '') return
    onAdd(inputValue.trim())
    setInputValue('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        aria-label="task-input"
      />
      <button type="submit">Add Task</button>
    </form>
  )
}

export default AddTaskForm
