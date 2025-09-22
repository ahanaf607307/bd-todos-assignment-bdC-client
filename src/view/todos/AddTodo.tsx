"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AddTodoForm } from "./AddTodoForm";

export function AddTodo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="cursor-pointer">
          Add Todo
        </Button>
      </DialogTrigger>
      <DialogContent className="p-4">
        <DialogTitle>Add New Todo</DialogTitle>
        {/* Insert the form component */}
        <AddTodoForm />

        <DialogFooter className="sm:justify-end pt-4">
          <DialogClose asChild>
            <Button
              type="button"
              className="cursor-pointer"
              variant="secondary"
            >
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
