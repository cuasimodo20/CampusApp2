import { render, screen } from '@testing-library/react'
import App from './App.jsx'
describe('HU-05 · Consulta acerca de los docentes', () => {
  it('Muestra la información de los docentes previos a cargar una materia', () => {
    render(<App hoy="2026-11-25" />)
    expect(screen.getByText('Materia impartida')).toBeTruthy()
    expect(screen.getByText('Nivel de entendimiento')).toBeTruthy()
    expect(screen.getByText('Evaluaciones docentes')).toBeTruthy()
    expect(screen.getByText('Datos generales y nivel de preparación')).toBeTruthy()
})
it('Datos generales limitados por seguridad', () => {
 render(<App hoy="2026-11-18" />)
 expect(screen.queryByText('Scrum')).toBeNull()
})
})