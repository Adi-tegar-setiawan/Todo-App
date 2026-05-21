import { useState } from 'react'
import './App.css'
import Todo from './components/Todo';

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const handleAddTodo = () => {
    if(todo === '') return
    setTodos([...todos, {
      text: todo,
      completed: false
    }])
    setTodo('')
  }

  const handleDeleteTodo = (index) => {
    const newTodo = todos.filter((_, i) => i !== index)
    setTodos(newTodo)
  }

  const handleCompleted = (index) => {
      const updateTodo = todos.map((item, i) => {
        if(i === index) {
          return {
            ...item,
            completed: !item.completed
          }
        }

        return item
      })

      setTodos(updateTodo)
  }
 return (
  <div className='min-h-screen bg-gray-100 flex justify-center items-center'>
      <div className='bg-white p-5 rounded-xl shadow-md w-100'>
        <h1 className='text-2xl font-bold mb-5'>
          Todo App
        </h1>
        <input type="text" placeholder='Masukan todo' className='border w-full p-2 rounded-lg' value={todo} onChange={(e) => setTodo(e.target.value)}/>
        <button onClick={handleAddTodo} className='bg-blue-500 text-wite w-full mt-3 p-2 rounded-lg'>Tambah</button>
        <Todo todos={todos} onDelete={handleDeleteTodo} onComplited={handleCompleted}/>
      </div>
  </div>
 )
}

export default App
