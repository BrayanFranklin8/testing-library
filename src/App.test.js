import { fireEvent, render, screen } from '@testing-library/react'
import App from  './App'

describe('Testes para o componente principal', () => {
  test('Deve redenrizar corretamente', () =>{
    render(<App/>)
    expect(screen.getByText('cadastrar')).toBeInTheDocument()
  })
  test('Deve adcionar "estudar react" na lista', () => {
    render (<App/>)
    fireEvent.change(screen.getByTestId('CAMPO-TAREFA'),{
      target:{
        value:'estudar react'
      }
    })
    fireEvent.click(screen.getByTestId('btn-cadastrar'))
    expect(screen.getByText('estudar react')).toBeInTheDocument()
  })
})