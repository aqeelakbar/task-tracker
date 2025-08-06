/// <reference types="vitest" />
import { render, screen } from '@testing-library/react'
import TaskItem from './TaskItem'
import type { Task } from './TaskItem'

import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'


const mockTask: Task = {
  id: 1,
  text: 'Write unit tests',
  completed: false,
}

test('renders task text', () => {
  render(
    <TaskItem
      task={mockTask}
      onToggle={() => {}}
      onDelete={() => {}}
    />
  )

  // Check that the task's text is in the document
  expect(screen.getByText(/write unit tests/i)).toBeInTheDocument()
})

test('calls onToggle when checkbox is clicked', async () => {
  const user = userEvent.setup()
  const onToggleMock = vi.fn()

  render(
    <TaskItem
      task={mockTask}
      onToggle={onToggleMock}
      onDelete={() => {}}
    />
  )
  const checkbox = screen.getByRole('checkbox')
  await user.click(checkbox)

  expect(onToggleMock).toHaveBeenCalledWith(mockTask.id)
})

test('calls onDelete when delete button is clicked', async () => {
  const user = userEvent.setup()
  const onDeleteMock = vi.fn()

  render(
    <TaskItem
      task={mockTask}
      onToggle={() => {}}
      onDelete={onDeleteMock}
    />
  )

  const deleteButton = screen.getByRole('button', {
    name: `delete-${mockTask.id}`,
  })

  await user.click(deleteButton)

  expect(onDeleteMock).toHaveBeenCalledWith(mockTask.id)
})