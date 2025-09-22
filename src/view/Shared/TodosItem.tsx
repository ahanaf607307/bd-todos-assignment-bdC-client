import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import TodosService from "@/modules/todos/todos.service";
import { Check, CheckCheck } from "lucide-react";

interface ITodo {
  _id: string;
  title: string;
  desc: string;
  isCompleted: boolean;
  isDeleted: boolean;
}

interface TodoItemProps {
  singleTodo: ITodo;
}

export function TodoItem({ singleTodo }: TodoItemProps) {
  const { _id, title, desc, isCompleted } = singleTodo;

  const handleComplete = async (id: string) => {
    const updatedTodo = {
      isCompleted: true,
    };

    try {
      await TodosService.updatePartial1(id, updatedTodo);
      console.log("Todo updated");
    } catch (error) {
      console.error("Failed to update todo:", error);
    }
  };

  return (
    <Card className="w-full">
      <CardContent className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Text Block */}
        <div className="flex-1 w-full">
          <h1 className="font-semibold text-base md:text-lg">{title}</h1>
          <p className="text-sm text-gray-500">{desc}</p>
        </div>

        {/* Buttons */}
        <div className="flex flex-row md:flex-row gap-2 w-full md:w-auto justify-end">
          <Button
            className={`${
              isCompleted ? "text-gray-400" : "text-gray-100"
            } cursor-pointer`}
            onClick={() => handleComplete(_id)}
            disabled={isCompleted}
          >
            {isCompleted ? (
              <CheckCheck className="w-4 h-4" />
            ) : (
              <Check className="w-4 h-4" />
            )}
          </Button>

          <Button variant="secondary">Update</Button>
        </div>
      </CardContent>
    </Card>
  );
}
