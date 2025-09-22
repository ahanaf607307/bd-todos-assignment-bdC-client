import { Todo } from "@/Types/TodoType";
import axiosPublic from "../Shared/axiosPublic";

export default class TodosService {
  static async create(data: any) {
    const body = { ...data };
    const response = await axiosPublic.post("/create-todo", body);
    return response.data;
  }

  static async getAll() {
    const response = await axiosPublic.get("/");
    return response.data;
  }

  static async updatePartial(id: string | number) {
    const response = await axiosPublic.patch(`/${id}`);
    return response.data;
  }

  static async updatePartial1(id: string | number, data: Partial<Todo>) {
    const response = await axiosPublic.patch(`/${id}`, data);
    return response.data;
  }
}
