import React, { useState } from "react";
// id, title, completed

interface ToDo {
  id: number;
  title: string;
  content?: string;
  isCompleted: boolean;
}
const App = () => {
  const [toDos, setTodos] = useState<ToDo[]>([]);
  const [inputValue, setInputValue] = useState("");

  const addToDo = () => {
    const newToDo:ToDo = {
      id: Date.now(),
      title: inputValue,
      isCompleted: false,
    };
    setTodos([...toDos, newToDo]);
    setInputValue('');
    console.log(toDos);
  };

  const onImputChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const deleteToDo = (id:number) => {
    const newState = toDos.filter((todo: ToDo) => todo.id !== id)
    setTodos(newState) 
    
  }
  const completeToDO = (id: number) =>{
    const newState = toDos.map((todo:ToDo) => {
      return todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo
    })
    setTodos(newState)
  }
  return (
    <div>
      <h1>To Do List</h1>
      <div>
        <input type="text" onChange={onImputChange} value={inputValue} />
        <button onClick={addToDo}>Add</button>
      </div>
      <div>
        {
          toDos.map(todo => {
            return (
              <div key={todo.id} style={{
                backgroundColor: todo.isCompleted?'gray':'green',
                margin:'4px',
                display: "flex",
                justifyContent: 'space-evenly'
              }}>
                <h2>{todo.title}</h2>
                <button onClick={() => deleteToDo(todo.id)}>delete</button>
                <button onClick={() => completeToDO(todo.id)}>coomplete</button>
              </div>
            )
          })
        }
      </div>
    </div>
  );
};

export default App;
