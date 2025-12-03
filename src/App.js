import { useState } from "react";


function App() {
  const[tarefas,setTarefas] = useState([])
  const[tarefaTemp,setTarefaTemp] = useState('')
  function cadastrarTarefa(){
    setTarefas([...tarefas, tarefaTemp])
    setTarefaTemp('')
  }


  return (
    <div className="App">
      <input data-testid="CAMPO-TAREFA" type="text" value={tarefaTemp} onChange={evento => setTarefaTemp(evento.target.value)}/>
      <button data-testid="btn-cadastrar" onClick={cadastrarTarefa} type="button">cadastrar</button>
      <ul>
        {tarefas.map(tarefa =>(
          <li key={tarefa}>{tarefa}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
