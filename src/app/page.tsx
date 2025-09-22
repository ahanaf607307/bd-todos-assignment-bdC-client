import SharedTitle from "@/view/Shared/SharedTitle";
import { AddTodo } from "@/view/todos/AddTodo";

import Todos from "@/view/todos/Todos";

export default function Home() {
  return (
    <div className="min-h-screen p-5 md:p-10 mx-auto max-w-2xl flex flex-col gap-y-5 justify-center items-center">
      <div className="flex justify-between items-center w-full">
        <SharedTitle />
        <AddTodo />
      </div>
      <Todos />
    </div>
  );
}
