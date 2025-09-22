"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import TodosService from "@/modules/todos/todos.service";
import { useForm } from "react-hook-form";

interface Todo {
  title: string;
  desc?: string;
}

export function AddTodoForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Todo>();

  const onSubmit = async (data: Todo) => {
    const fetchData = await TodosService.create(data);
    console.log("API Response:", fetchData); // optional
    if (fetchData.success == true) {
      alert("Todos Added Successfully");
    }
    reset();
  };

  return (
    <Card className="w-full shadow-none border-0">
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              type="text"
              placeholder="Enter todo title"
              {...register("title", { required: true })}
            />
            {errors.title && (
              <p className="text-red-500 text-sm">Title is required</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea
              id="desc"
              placeholder="Enter todo description"
              rows={3}
              {...register("desc")}
            />
          </div>

          <Button type="submit" className="w-full cursor-pointer">
            Add Todo
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
