export default function Todo({todos, onDelete, onComplited}) {
    return (
        <div className="mt-5">
            {
                todos.map((item, index) => (
                    <div key={index} className="bg-gray-100 p-2 rounded-lg mt-2">
                        <p className={item.completed && "line-through text-gray-400"}>{item.text}</p>
                        <button className="bg-red-500 text-white w-full mt-3 p-2 rounded-lg" onClick={() => onDelete(index)}>Hapus</button>
                        <button className="bg-green-500 text-white w-full mt-3 p-2 rounded-lg" onClick={() => onComplited(index)}>Completed</button>
                    </div>
                ))
            }
        </div>
    )
}