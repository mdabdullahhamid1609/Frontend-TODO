import React, { useState,  useEffect, useCallback } from "react";
import { useParams } from "react-router";

const ItemDisplay = () => {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const getSingleTodo = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/todos/${id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")} `,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      setTodo(result.data.todo);
    } catch (error) {
      console.error("❌ Failed to fetch todo:", error);
    }
  }, [id]);
  useEffect(() => {
    getSingleTodo();
  }, [getSingleTodo]);

  console.log(todo);

  if(!todo)
    return null;

  return (
    <>
      <div>
        <div>
          <p>{id} navigate to display</p>
          <p>{todo.title}</p>
          <p>{todo.description}</p>
          <p>{todo.dueDate}</p>
        </div>
      </div>
    </>
  );
};

export default ItemDisplay;
