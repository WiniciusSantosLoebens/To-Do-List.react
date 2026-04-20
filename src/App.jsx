import { useState } from 'react'
import './App.css'

function App() {
  
  const [tarefas, setTarefas] = useState([]);
  const [textoInput, setTextoInput] = useState('');
  const adicionarTarefa = (e) => {
    e.preventDefault(); 
    if (textoInput.trim() === '') return; 

    const novaTarefa = {
      id: Date.now(), 
      text: textoInput
    };
    setTarefas([...tarefas, novaTarefa]);

    setTextoInput('');
  };

  const removerTarefa = (id) => {
    const listaFiltrada = tarefas.filter(tarefa => tarefa.id !== id);
    setTarefas(listaFiltrada);
  };

  return (
    <div className="container">
      <h1>Lista de Tarefas (React)</h1>
      <form onSubmit={adicionarTarefa} style={{ marginBottom: '20px' }}>
        <input 
          type="text"
          placeholder="O que você precisa fazer?"
          value={textoInput}
          onChange={(e) => setTextoInput(e.target.value)} 
          style={{ padding: '8px', marginRight: '5px' }}
        />
        <button type="submit">Adicionar</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            padding: '10px', 
            borderBottom: '1px solid #ccc' 
          }}>
            {tarefa.text}
            <button 
              className='remove-btn'
              onClick={() => removerTarefa(tarefa.id)}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
      {tarefas.length === 0 && <p>Nenhuma tarefa por enquanto! 😊</p>}
    </div>
  )
}
export default App