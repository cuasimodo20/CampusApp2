import { render, screen } from '@testing-library/react'
import App from './App.jsx'

describe('hu-05 . Visualización docente', () => {
  it('Muestra las tareas pendientes', () => {
    render(<App hoy="2026-11-18" />)
    expect(screen.getByText('Investigación respecto a maquinas virtuales')).toBeTruthy()
    expect(screen.getByText('Vencimiento: 23/11/2026')).toBeTruthy()
    expect(screen.getByText('Metodología de la investigación')).toBeTruthy()
    expect(screen.getByText('clean Code')).toBeTruthy()
  })

  it('no muestra los datos mas personales de los docentes', () => {
    render(<App hoy="2026-11-18" />)
    expect(screen.queryByText('Scrum')).toBeNull()
  })

})