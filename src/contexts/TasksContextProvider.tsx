import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { TasksContext } from "./TasksContext";
import type { Task } from "../entities/Task";
import { tasksServices } from "../services/api";

interface TasksContextProviderProps {
  children: ReactNode;
}

export const TasksContextProvider: React.FC<TasksContextProviderProps> = ({
  children,
}) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await tasksServices.fetchTasks();
        setTasks(data);
      } catch (error) {
        console.error("Erro ao carregar tarefas:", error);
      }
    };

    loadTasks();
  }, []);

  const createTask = async (attributes: Omit<Task, "id">) => {
    const newTask = await tasksServices.createTask(attributes);

    setTasks((currentState) => [...currentState, newTask]);
  };

  const updateTask = async (
    id: string,
    attributes: Partial<Omit<Task, "id">>
  ) => {
    const updatedTask = await tasksServices.updateTask(id, attributes);

    setTasks((currentState) =>
      currentState.map((task) =>
        task.id === id ? updatedTask : task
      )
    );
  };

  const deleteTask = async (id: string) => {
    await tasksServices.deleteTask(id);

    setTasks((currentState) =>
      currentState.filter((task) => task.id !== id)
    );
  };

  return (
    <TasksContext.Provider
      value={{ tasks, createTask, updateTask, deleteTask }}
    >
      {children}
    </TasksContext.Provider>
  );
};