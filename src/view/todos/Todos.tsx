"use client";
import TodosService from "@/modules/todos/todos.service";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { TodoItem } from "../Shared/TodosItem";

const Todos = () => {
  const [todo, setTodo] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const allTodosData = async () => {
      const fetchData = await TodosService.getAll();
      setTodo(fetchData?.todo);
      setLoading(false);
    };
    allTodosData();
  }, []);

  console.log(todo);
  return (
    <div className="w-full flex flex-col gap-y-4 items-center justify-center min-h-[400px]">
      {loading ? (
        <Loader className="h-24 flex justify-center items-center" />
      ) : (
        <div className="w-full flex flex-col gap-y-5">
          {todo.map((singleTodo, index) => (
            <TodoItem key={index} singleTodo={singleTodo} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Todos;
