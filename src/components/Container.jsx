import Todo from "./Todo"

export default function Container({todo, setTodo, todos, setTodos}) {
    const handleTodo = () => {
        setTodos([...todos, todo])
    }
    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center">
            <div className="bg-white p-5 rounded-x1 shadow-md w-100">
                <h1 className="text-2xl font-bold mb-5">
                    Todo App
                </h1>
                <input type="text" placeholder="Masukan todo" className="border w-full p-2 rounded-lg" value={todo}
                onChange={(e) => setTodo(e.target.value)}/>
                <button className="bg-blue-500 text-white w-full mt-3 p-2 rounded-lg" onClick={handleTodo}>Tambah</button>
                <Todo todos={todos}/>
            </div>
        </div>
    )
}