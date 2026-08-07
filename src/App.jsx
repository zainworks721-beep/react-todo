
import Navbar from "./components/Navbar/Navbar";
import Todo from "./components/Todos/Todo";
import Completed from "./components/Compelet/Compelet";
import Tasks from "./components/Pending-Task/Task";

import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import { signInAnonymously } from "firebase/auth";

import { auth, db } from "./Firebase/FireBaseConfig";

import {
  doc,
  setDoc,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  updateDoc,
} from "./Firebase/FirebaseFireStore";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [compeletTodo, setCompeletTodos] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [user, setUser] = useState(null);

  const [editId, setEditId] = useState(null);

    useEffect(() => {
    const createAnonymousUser = async () => {
      try {
        const userCredential = await signInAnonymously(auth);

        const currentUser = userCredential.user;

        setUser(currentUser);

        await setDoc(
          doc(db, "users", currentUser.uid),
          {
            uid: currentUser.uid,
            createdAt: Date.now(),
          },
          { merge: true }
        );
      } catch (error) {
        console.log(error);
      }
    };

    createAnonymousUser();
  }, []);


    useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(
      collection(db, "users", user.uid, "todos"),
      (snapshot) => {
        const allTodos = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const pending = allTodos.filter(
          (item) => !item.isCompelet
        );

        const completed = allTodos.filter(
          (item) => item.isCompelet
        );

        setTodos(pending);
        setCompeletTodos(completed);
        setUnreadCount(completed.length);
      }
    );

    return () => unsubscribe();
  }, [user]);

    const handleAddTodo = async () => {
    if (todo.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Oops!",
        text: "Your todo can't be empty.",
        background: "#111827",
        color: "#fff",
        confirmButtonColor: "#3b82f6",
      });
      return;
    }

    if (!user) return;

    try {

      if (editId) {

        await updateDoc(
          doc(db, "users", user.uid, "todos", editId),
          {
            todo: todo,
          }
        );

        setEditId(null);

      } else {

        await addDoc(
          collection(db, "users", user.uid, "todos"),
          {
            todo: todo,
            isCompelet: false,
            createdAt: Date.now(),
          }
        );

      }

      setTodo("");

      Swal.fire({
        icon: "success",
        title: editId ? "Todo Updated!" : "Todo Added!",
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (error) {
      console.log(error);
    }
  };

  const handleDelBtn = async (id) => {
  if (!user) return;

  try {
    await deleteDoc(
      doc(db, "users", user.uid, "todos", id)
    );

    Swal.fire({
      icon: "success",
      title: "Todo Deleted!",
      timer: 1200,
      showConfirmButton: false,
    });

  } catch (error) {
    console.log(error);
  }
};

const handleEditBtn = (id) => {
  const task = todos.find((item) => item.id === id);

  if (!task) return;

  setTodo(task.todo);
  setEditId(id);
};

const handleCheckBox = async (id) => {
  if (!user) return;

  try {
    await updateDoc(
      doc(db, "users", user.uid, "todos", id),
      {
        isCompelet: true,
      }
    );

    Swal.fire({
      icon: "success",
      title: "Task Completed!",
      timer: 1500,
      showConfirmButton: false,
    });

  } catch (error) {
    console.log(error);
  }
};



const handleUncomplete = async (id) => {
  if (!user) return;

  try {
    await updateDoc(
      doc(db, "users", user.uid, "todos", id),
      {
        isCompelet: false,
      }
    );

  } catch (error) {
    console.log(error);
  }
};

let router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar unreadCount={unreadCount} />

        <Todo
          todo={todo}
          todos={todos}
          setTodo={setTodo}
          handleAddTodo={handleAddTodo}
          handleDelBtn={handleDelBtn}
          handleEditBtn={handleEditBtn}
          handleCheckBox={handleCheckBox}
        />
      </>
    ),
  },

  {
    path: "/task",
    element: (
      <>
        <Navbar unreadCount={unreadCount} />

        <Tasks
          todos={todos}
          handleComplete={handleCheckBox}
        />
      </>
    ),
  },

  {
    path: "/compeletTask",
    element: (
      <>
        <Navbar unreadCount={unreadCount} />

        <Completed
          compeletTodo={compeletTodo}
          handleUncomplete={handleUncomplete}
          setUnreadCount={setUnreadCount}
        />
      </>
    ),
  },
]);

return <RouterProvider router={router} />;
}

export default App;

