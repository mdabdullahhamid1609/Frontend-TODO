import React, { useState, useEffect } from "react";
import Modal from "./Modal";
import { useNavigate } from "react-router";

const Main = ({ todos, setIsTodoUpdated }) => {
  const navigate = useNavigate();
  //console.log(todos);
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [description, setDescription] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // ✅ Delete Todo
  const handleDelete = (idx) => {
    const todo = todos[idx];
    //re-write this code using Backend logic
    //call backend api to delete current "deleteIndex"
    handleDeleteFetch(todo["_id"]);
  };

  const handleDeleteFetch = async (id) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/todos/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log("✅ Todo deleted successfully:", result);
      alert("Todo deleted successfully!");
    } catch (error) {
      console.error("❌ Failed to delete todo:", error);
      alert("Failed to delete todo!");
    } finally {
      setIsTodoUpdated(true);
    }
  };

  // ✅ Reset form fields
  const resetForm = () => {
    setTitle("");
    setDueDate(new Date().toISOString().split("T")[0]);
    setDescription("");
  };

  // ✅ Add Todo
  const handleAdd = () => {
    //setTodos([...todos, { title, dueDate, description }]); //remove this line
    //add new logic to add a new todo by calling the backend create todo api
    handleAddFetchRequest();
    resetForm();
    setOpen(false);
  };

  // ✅ Update Todo
  const handleUpdate = () => {
    const updated = [...todos];
    updated[editIndex] = { title, dueDate, description };
    // setTodos(updated); // remove this line
    // call backend to edit todo item
    updateTodo();
    setEditIndex(null);
    resetForm();
    setOpenEdit(false);
  };

  // ✅ Open edit modal
  const handleEdit = (idx) => {
    const todo = todos[idx];
    setTitle(todo.title);
    setDueDate(todo.dueDate);
    setDescription(todo.description);
    setEditIndex(todo["_id"]);
    setOpenEdit(true);
    console.log(todo.dueDate);
  };

  const handleAddFetchRequest = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          title,
          description,
          dueDate,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log("✅ Todo created successfully:", result);
    } catch (error) {
      console.error("❌ Failed to create todo:", error);
    } finally {
      setIsTodoUpdated(true);
    }
  };

  const updateTodo = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/todos/${editIndex}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            title,
            description,
            dueDate,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Todo updated successfully:", result);
      alert("Todo updated successfully!");
    } catch (error) {
      console.error("Failed to update todo:", error);
      alert("Failed to update todo!");
    } finally {
      setIsTodoUpdated(true);
    }
  };
  const handlelogout = () => {
    localStorage.removeItem("token");
    console.log("token deleted");
    navigate("/");
  };

  const handleCheck = (id) => {
    // Move to a separate route for the todo item with id 
    navigate(`/item/${id}`);
  };

  useEffect(() => {
    console.log(todos.map((x) => x["_id"]));
  }, [todos]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6">
      <p className="text-2xl mb-4">Todo List</p>
      {/* Add Todo Button */}
      <button
        className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
        onClick={() => {
          resetForm();
          setEditIndex(null); // make sure it's add mode
          setOpen(true);
        }}
      >
        Add Todo
      </button>{" "}
      <br /> <br />
      <div>
        <div className="logout">
          <button className="bg-green-500 text-white" onClick={handlelogout}>
            Logout
          </button>
        </div>
      </div>
      {/* Show Todos */}
      <ul className="mt-6 w-full max-w-md space-y-2">
        {todos.map((todo, idx) => (
          <li
            key={idx}
            className="flex justify-between items-center border px-3 py-2 rounded-md"
          >
            <div>
              <p className="font-medium">{todo.title}</p>
              <p className="text-sm text-slate-600">
                {new Date(todo.dueDate).toString()}
              </p>
              <p className="text-sm text-slate-600">{todo.description}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleCheck(todo["_id"])}>Check</button>
              <button
                onClick={() => handleEdit(idx)}
                className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(idx)}
                className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      {/* Modal */}
      {openEdit && (
        <Modal
          isOpen={openEdit}
          onClose={() => {
            setOpenEdit(false);
            setEditIndex(null);
            resetForm();
          }}
          title={"Edit Todo"}
        >
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="border px-2 py-1 w-full rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="date"
              className="border px-2 py-1 w-full rounded"
              value={dueDate.split("T")[0]}
              onChange={(e) =>
                setDueDate(new Date(e.target.value).toISOString().split("T")[0])
              }
            />

            <input
              type="text"
              placeholder="Enter your description"
              className="border px-2 py-1 w-full rounded"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => {
                setOpenEdit(false);
                setEditIndex(null);
                resetForm();
              }}
              className="rounded-md px-3 py-2 bg-slate-200 hover:bg-slate-300"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              className="rounded-md px-3 py-2 bg-yellow-600 text-white hover:bg-yellow-700"
            >
              Update
            </button>
          </div>
        </Modal>
      )}
      {/* Modal */}
      {open && (
        <Modal
          isOpen={open}
          onClose={() => {
            setOpen(false);
            setEditIndex(null);
            resetForm();
          }}
          title={"Add New Todo"}
        >
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="border px-2 py-1 w-full rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="date"
              className="border px-2 py-1 w-full rounded"
              value={dueDate}
              onChange={(e) =>
                setDueDate(new Date(e.target.value).toISOString().split("T")[0])
              }
            />

            <input
              type="text"
              placeholder="Enter your description"
              className="border px-2 py-1 w-full rounded"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => {
                setOpen(false);
                setEditIndex(null);
                resetForm();
              }}
              className="rounded-md px-3 py-2 bg-slate-200 hover:bg-slate-300"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              className="rounded-md px-3 py-2 bg-sky-600 text-white hover:bg-sky-700"
            >
              Submit
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Main;
