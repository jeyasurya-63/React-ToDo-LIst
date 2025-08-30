import React, { useState } from 'react'

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
   const addTask =()=>{
    if(input.trim()==="") return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };
    const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask =(id)=>{
    setTasks(
      tasks.map((task)=>
        task.id ===id ? { ...task, completed: !task.completed } : task
    )
  );
  };


   

  
   
    

  return (
        <div className='flex justify-center items-center min-h-screen bg-gray-100 p-4'>
           <div className='bg-white shadow-lg rounded-2xl p-6 w-full max-w-md'>
            <h1 className='text-2xl font-bold text-center mb-4 '>📝 To-Do List</h1>
            <div className='flex gab-2 mb-4'>
              <input type="text"
              className='flex-1 border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-400'
              placeholder='Enter a new task...'
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              onKeyDown={(e)=>e.key==="Enter" && addTask()}
               />
              <button
              onClick={addTask}
              className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition' 
              >
                Add
                </button>
            </div>
            <ul className='space-y-2'>
              {tasks.map((task, index) =>
               <li key={index}
              className='flex justify-between items-center rounded-lg '
              >
                  <span
                onClick={() => toggleComplete(task.id)}
                className={`cursor-pointer ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className='text-red-500 hover:text-red-700 '
              >
                X
              </button>
              
                </li>
              
              )}
             

              
            </ul>
           </div>

        </div>
    

  )
}

export default App