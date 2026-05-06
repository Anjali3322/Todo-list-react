// // import { useState } from "react"
// import React, {useState} from 'react'

// const Todo = () => {

//     const [input, setInput] = useState("");
//     const [todo,setTodo] = useState([]);
//     const [index, setIndex] = useState();
    

//     const addList = ()=>{
//        if(index!==null){
//         let updateIndex = [...todo];
//         updated[index].text=input
//         setTodo(updated);
//         setIndex(null);
//         setInput("");
//         return;
//        }
//        if(input === "") return;
//        setTodo([...todo, {text:input, completed: false}]);
//        setInput("");

//        //delete button code
//        const deleteTask = (i) =>{
//         let newList = [];
//         for(let j=0; j<todo.length; j++){
//             if(j!==i){
//                 newList.push(todo[j])
//             }
//         }
//         setTodo(newList);
//        };

//        //edit button code here
//        const editTask = (i) => {
//         setInput(todo[i].text);
//         setIndex(i);
//        };

//        //checkbox button code here//
//        const toggleCheck = (i) => {
//         let updated = [...todo];
//         updated[i].completed = !updated[i].completed;
//         setTodo(updated);
//        };

// // COUNT
//         let completed = 0;
//         for (let i = 0; i < todo.length; i++) {
//             if (todo[i].completed) completed++;
//         }
//   let uncompleted = todo.length - completed;
  
//     }

//   return (
//     <div>
//       <h1>Todo-list</h1>
//       <form action="">
//         <input
//           value={input} onChange={(e) => setInput(e.target.value)}
//         type="text"
//           placeholder="Enter daily task here...."/>
//         <button onClick={addList}>{index !== null ? "update" : "add"}</button>

//         <ul>
//           {todo.map((item, i) => ( <li key={i}>
//               <div> <input type="checkbox" checked={item.completed} onChange={() => toggleCheck(i)}/>

//                 <p style={{
//                     textDecoration: item.completed ? "line-through" : "none",
//                     color: item.completed ? "grey" : "black",
//                   }}>
//                   {item.text}
//                 </p>
//               </div>

//               <div>
//                 <button onClick={() => deleteTask(i)}>delete</button>

//                 <button onClick={() => editTask(i)}>edit</button>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </form>
//     </div>
//   );
// }

// export default Todo

import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);
  const [index, setIndex] = useState(null);

  // ADD / UPDATE
  const addList = () => {
    if (index !== null) {
      let updated = [...todo];
      updated[index].text = input;
      setTodo(updated);
      setIndex(null);
      setInput("");
      return;
    }

    if (input === "") return;

    setTodo([
      ...todo,
      { text: input, completed: false }
    ]);

    setInput("");
  };

  // DELETE
  const deleteTask = (i) => {
    let newList = [];

    for (let j = 0; j < todo.length; j++) {
      if (j !== i) {
        newList.push(todo[j]);
      }
    }

    setTodo(newList);
  };

  // EDIT
  const editTask = (i) => {
    setInput(todo[i].text);
    setIndex(i);
  };

  // CHECKBOX
  const toggleCheck = (i) => {
    let updated = [...todo];
    updated[i].completed = !updated[i].completed;
    setTodo(updated);
  };

  // COUNT
  let completed = 0;
  for (let i = 0; i < todo.length; i++) {
    if (todo[i].completed) completed++;
  }
  let uncompleted = todo.length - completed;

  return (
    <div>
      <h1>Todo App</h1>

      <div className="todo-list">
        <div >
            <input value={input} onChange={(e) => setInput(e.target.value)}/>

      <button onClick={addList}>
        {index !== null ? "Update" : "Add"}
      </button>
        </div>

      <ul>
        {todo.map((item, i) => (
          <li key={i}>
            <div>
              <input type="checkbox" checked={item.completed} onChange={() => toggleCheck(i)}/>

              <p style={{textDecoration: item.completed ? "line-through" : "none", color: item.completed ? "grey" : "black" }}>
                {item.text}
              </p>
            </div>

            <div>
              <button onClick={() => deleteTask(i)}>Delete</button>
              <button onClick={() => editTask(i)}>Edit</button>
            </div>
          </li>
        ))}
      </ul>

      <h3>
        Completed: {completed} | Uncompleted: {uncompleted}
      </h3>
      </div>
    </div>
  );
}

export default App;