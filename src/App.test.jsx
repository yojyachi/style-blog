import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('AUREL blog app', () => {
  it('renders the home page hero and journal content', () => {
    render(<App />)

    expect(screen.getByText(/Quiet lines. Loud attitude./i)).toBeInTheDocument()
    expect(screen.getAllByText(/Featured story/i).length).toBeGreaterThan(0)
  })
})
