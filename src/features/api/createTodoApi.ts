import type { AxiosResponse } from "axios";
import type { InputCreateTodo, Todo } from "../type/todo-type";
import axiosInstance from "../../utils/axios-instance";

export default async function createTodoApi({title, isCompleted}:InputCreateTodo) {
    const res: AxiosResponse<Todo, InputCreateTodo> = await axiosInstance.post("data/Todos", {
          title,
          isCompleted,
        });
    
    return res?.data;
}