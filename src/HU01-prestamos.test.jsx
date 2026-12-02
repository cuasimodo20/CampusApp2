import { render, screen } from '@testing-library/react'
import App from './App.jsx'

describe('hu-01 · mis préstamos', () => {
  it('muestra los préstamos activos con su libro y fecha de devolución', () => {
    render(<App hoy="2026-11-18" />)
    expect(screen.getByText('Investigación respecto a maquinas virtuales')).toBeTruthy()
    expect(screen.getByText('Vencimiento: 23/11/2026')).toBeTruthy()
    expect(screen.getByText('Metodología de la investigación')).toBeTruthy()
    expect(screen.getByText('clean Code')).toBeTruthy()
  })

  it('no muestra los préstamos de otras personas', () => {
    render(<App hoy="2026-11-18" />)
    expect(screen.queryByText('Scrum')).toBeNull()
  })

})