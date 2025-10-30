import React, { useEffect, useState } from "react";

import Main from "../Compo/Main";

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [isTodoUpdated, setIsTodoUpdated] = useState(false);

  const fetchTodos = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/todos`, {
        method: "GET",
        headers: {
          Authorization:
            `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Todos fetched:", data);
      setTodos(data.data.todos);
    } catch (error) {
      console.error("❌ Failed to fetch todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  useEffect(() => {
    console.log(isTodoUpdated);
    if (isTodoUpdated) {
      fetchTodos();
      setIsTodoUpdated(false);
    }
  }, [isTodoUpdated]);

  return (
    <div>
      <Main
        todos={todos}
        setTodos={setTodos}
        setIsTodoUpdated={setIsTodoUpdated}
      />
    </div>
  );
};

export default Home;
