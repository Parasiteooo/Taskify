import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";
import Navbar from "./Component/Navbar";
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";


const AppLayout = () => {
  const [todos, settodos] = useState([]);
  const [todo, settodo] = useState("");
  const [showFinished, setShowFinished] = useState(false);

   useEffect(()=>{
    let todoString = localStorage.getItem("todos");
    if(todoString){
      let todos= JSON.parse(todoString);
      settodos(todos);
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos]);

  const toggleFinished = ()=>{
setShowFinished(!showFinished)
  }

  const handleChange = (e) => {
    settodo(e.target.value);
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item =>{
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    settodos(newTodos);
  }

  const handleEdit = (e,id) => {
   let t=  todos.find((item)=> item.id === id)
   if(t) settodo(t.todo);

   let newTodos = todos.filter((item)=> item.id !== id)
   settodos(newTodos);
  }
  const handleDelete = (e,id) => {
  let newTodos = todos.filter((item)=> item.id !== id)
  settodos(newTodos);
  }

  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    settodo("");
  }
  return (
    <>
   
      <Navbar />
      <div className=" mx-3 md:container md:mx-auto my-5 bg-violet-100 rounded-xl p-5 min-h-[80vh] md:w-1/2">
      <h1 className="font-bold text-center text-2xl">Taskify - Get things done, effortlessly.</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-xl font-bold">Add a Todo</h2>
          <div className="flex gap-4">
          <input className="bg-white w-full rounded-full p-2" type="text" value={todo} onChange={handleChange} />
          <button onClick={handleAdd} disabled={todo.length < 3} className="bg-violet-800 hover:bg-violet-950 text-white font-bold disabled:bg-violet-950 cursor-pointer rounded-full px-5">Save</button> 
          </div>
        </div>

      <input type="checkbox" checked={showFinished} onChange={toggleFinished} /> Show Finished
      
        <h2 className="text-xl font-bold my-3">Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div className="m-5">No Todos to Display</div>}
          {todos.map((item) => {

            return (showFinished || !item.isCompleted) &&  (
              <div key={item.id} className="todo flex  my-3 justify-between">
                <div className="flex gap-5">
                <input onChange={handleCheckbox} type="checkbox" name={item.id} checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through" : " "}>{item.todo}</div>
                </div>
                <div className="buttons flex h-full">
                  <button onClick={(e)=>handleEdit(e,item.id)} className="bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-2 font-bold"><FaEdit /></button>
                  <button onClick={(e)=>{handleDelete(e,item.id)}} className="bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-2 font-bold"><MdDelete /></button>
                </div>
              </div>

            )
          })}
        </div>
      </div>
    </>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<AppLayout />);
