import Navbar from "./component/Navbar/Navbar"
import Todo from "./component/Todos/Todo"
import Completed from "./component/Compelet/Compelet";
import React, { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import Swal from "sweetalert2";
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";
import Tasks from "./component/Pending-Task/Task";


function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [compeletTodo, setCompeletTodos] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);


  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    const storedCompleted = localStorage.getItem("completedTodos");
    const storedUnread = localStorage.getItem("unreadCount");

    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }

    if (storedCompleted) {
      setCompeletTodos(JSON.parse(storedCompleted));
    }

    if (storedUnread) {
      setUnreadCount(JSON.parse(storedUnread));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem(
      "completedTodos",
      JSON.stringify(compeletTodo)
    );
  }, [compeletTodo]);

  useEffect(() => {
    localStorage.setItem(
      "unreadCount",
      JSON.stringify(unreadCount)
    );
  }, [unreadCount]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const handleAddTodo = () => {
    if (todo.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Oops!",
        text: "Your todo can't be empty.",
        background: "#111827",
        color: "#fff",
        confirmButtonColor: "#3b82f6",
      });
      return

    }

    setTodos([...todos, { id: uuidv4(), todo: todo, isCompelet: false }])
    setTodo("")
  }


  const handleCheckBox = (id) => {

    const taskToComplete = todos.find(
      (item) => item.id === id
    );

    if (!taskToComplete) return;

    const completedTask = {
      ...taskToComplete,
      isCompelet: true
    };

    setCompeletTodos((prev) => [
      ...prev,
      completedTask
    ]);

    setTodos((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setUnreadCount((prev) => prev + 1);

    Swal.fire({
      icon: "success",
      title: "Task Completed!",
      text: "Great job! You completed this task.",
      background: "#111827",
      color: "#fff",
      confirmButtonColor: "#22c55e",
      timer: 2000,
      showConfirmButton: false,
    });
  };

  const handleDelBtn = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  const handleEditBtn = (id) => {
    let index = todos.findIndex((item) => {
      return id === item.id
    })
    setTodo(todos[index].todo)

    let newTodos = todos.filter((item) => {
      return item.id !== id
    })
    setTodos(newTodos)

  }

  const handleUncomplete = (id) => {

    const task = compeletTodo.find(item => item.id === id);

    setCompeletTodos(
      compeletTodo.filter(item => item.id !== id)
    );

    setTodos([
      ...todos,
      {
        ...task,
        isCompelet: false
      }
    ]);

  };
  const handleComplete = (id) =>{
    
    const taskToComplete = todos.find(
      (item) => item.id === id
    );

    if (!taskToComplete) return;

    const completedTask = {
      ...taskToComplete,
      isCompelet: true
    };

    setCompeletTodos((prev) => [
      ...prev,
      completedTask
    ]);

        setTodos((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setUnreadCount((prev) => prev + 1);
    
  }
  let router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Navbar unreadCount={unreadCount} />

          <Todo
            setTodo={setTodo}
            handleEditBtn={handleEditBtn}
            handleDelBtn={handleDelBtn}
            handleCheckBox={handleCheckBox}
            handleAddTodo={handleAddTodo}
            todos={todos}
            todo={todo}
          />
        </>
      ),
    },

    {
      path: "/compeletTask",
      element: (
        <>
          <Navbar unreadCount={unreadCount} />
          <Completed compeletTodo={compeletTodo} setUnreadCount={setUnreadCount} handleUncomplete={handleUncomplete} />
        </>
      ),
    },

    {
      path: "/task",
      element: (
        <>
          <Navbar unreadCount={unreadCount} />
          <Tasks todos={todos}
            handleComplete={handleComplete} />
        </>
      )
    }
  ]);


  return (

    <RouterProvider router={router} />


  )
}

export default App
