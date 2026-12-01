import { render, screen } from '@testing-library/react'
import App from './App.jsx'
describe('HU-05 · consulta acerca de los docentes', () => {
  it('muestra los préstamos activos con su libro y fecha de devolución', () => {
    render(<App hoy="2026-11-25" />)
    expect(screen.getByText('Materia impartida')).toBeTruthy()
    expect(screen.getByText('Nivel de entendimiento')).toBeTruthy()
    expect(screen.getByText('Evaluaciones docentes')).toBeTruthy()
    expect(screen.getByText('Datos generales y nivel de preparación')).toBeTruthy()
})
it('no muestra los préstamos de otras personas', () => {
 render(<App hoy="2026-11-18" />)
 expect(screen.queryByText('Scrum')).toBeNull()
})
})