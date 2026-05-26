import { useEffect, useState } from "react";
import ListCard from "./ListCard";
import TodoFilter from "./TodoFilter";
import useGetTodos from "../hooks/useGetTodo";
import axiosInstance from "../../utils/axios-instance";
import type { Todo } from "../type/todo-type";

export default function TodoList() {
  const { todos } = useGetTodos();

  const [todoList, setTodoList] = useState<Todo[]>([]);

  useEffect(() => {
    if (todos) {
      setTodoList(todos);
    }
  }, [todos]);

  const handleDelete = async (objectId: string) => {
    try {
      await axiosInstance.delete(`/data/todos/${objectId}`);

      setTodoList((prev) => prev.filter((todo) => todo.objectId !== objectId));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <ul className="list bg-base-100 rounded-sm shadow-md mt-3">
        {todoList?.map((todo) => (
          <ListCard
            key={todo.objectId}
            objectId={todo.objectId}
            title={todo.title}
            isCompleted={todo.isCompleted}
            onDelete={handleDelete}
          />
        ))}

        <TodoFilter />
      </ul>
    </>
  );
}
