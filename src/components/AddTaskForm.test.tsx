/// <reference types="vitest" />
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import AddTaskForm from './AddTaskForm'

test('calls onAdd with input value when submitted', async () => {
  const user = userEvent.setup()
  const onAddMock = vi.fn()

  render(<AddTaskForm onAdd={onAddMock} />)

  const input = screen.getByLabelText('task-input')
  const button = screen.getByRole('button', { name: /add task/i })

  await user.type(input, 'Learn unit testing')
  await user.click(button)

  expect(onAddMock).toHaveBeenCalledWith('Learn unit testing')
})

test('clears input after submission', async () => {
  const user = userEvent.setup()
  const onAddMock = vi.fn()

  render(<AddTaskForm onAdd={onAddMock} />)

  const input = screen.getByLabelText('task-input')
  const button = screen.getByRole('button', { name: /add task/i })

  await user.type(input, 'Another task')
  await user.click(button)

  expect(input).toHaveValue('')
})
