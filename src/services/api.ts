import type { Task } from "../entities/Task";

const TASKS_KEY = "task-manager:tasks";
const LEGACY_TASKS_KEY = "[]";

class HttpResponseError extends Error {
  constructor(response: Response) {
    super(`HTTP ${response.status}: ${response.statusText}`);
  }
}

const ensureSuccessfulResponse = (response: Response): void => {
  if (!response.ok) {
    throw new HttpResponseError(response);
  }
};

const readLocalTasks = (): Task[] => {
  let storedTasks = localStorage.getItem(TASKS_KEY);

  // Recupera dados da chave antiga, se existirem.
  if (storedTasks === null) {
    storedTasks = localStorage.getItem(LEGACY_TASKS_KEY);

    if (storedTasks !== null) {
      localStorage.setItem(TASKS_KEY, storedTasks);
      localStorage.removeItem(LEGACY_TASKS_KEY);
    }
  }

  if (!storedTasks) {
    return [];
  }

  try {
    return JSON.parse(storedTasks) as Task[];
  } catch {
    return [];
  }
};

const writeLocalTasks = (tasks: Task[]): void => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

const generateLocalTaskId = (tasks: Task[]): string => {
  let id = Date.now().toString();

  while (tasks.some((task) => task.id === id)) {
    id = (Number(id) + 1).toString();
  }

  return id;
};

export const tasksServices = {
  async fetchTasks(): Promise<Task[]> {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tasks`
      );

      ensureSuccessfulResponse(response);

      const tasks: Task[] = await response.json();

      writeLocalTasks(tasks);

      return tasks;
    } catch (error) {
      if (error instanceof HttpResponseError) {
        throw error;
      }

      return readLocalTasks();
    }
  },

  async createTask(attributes: Omit<Task, "id">): Promise<Task> {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tasks`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(attributes),
        }
      );

      ensureSuccessfulResponse(response);

      const newTask: Task = await response.json();

      const tasks = readLocalTasks();

      writeLocalTasks([...tasks, newTask]);

      return newTask;
    } catch (error) {
      if (error instanceof HttpResponseError) {
        throw error;
      }

      const tasks = readLocalTasks();

      const newTask: Task = {
        ...attributes,
        id: generateLocalTaskId(tasks),
      };

      writeLocalTasks([...tasks, newTask]);

      return newTask;
    }
  },

  async updateTask(
    id: string,
    attributes: Partial<Omit<Task, "id">>
  ): Promise<Task> {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tasks/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(attributes),
        }
      );

      ensureSuccessfulResponse(response);

      const updatedTask: Task = await response.json();

      const tasks = readLocalTasks();

      writeLocalTasks(
        tasks.map((task) =>
          task.id === id ? updatedTask : task
        )
      );

      return updatedTask;
    } catch (error) {
      if (error instanceof HttpResponseError) {
        throw error;
      }

      const tasks = readLocalTasks();

      const existingTask = tasks.find(
        (task) => task.id === id
      );

      if (!existingTask) {
        throw new Error("Task not found", { cause: error });
      }

      const updatedTask = {
        ...existingTask,
        ...attributes,
      };

      writeLocalTasks(
        tasks.map((task) =>
          task.id === id ? updatedTask : task
        )
      );

      return updatedTask;
    }
  },

  async deleteTask(id: string): Promise<void> {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tasks/${id}`,
        {
          method: "DELETE",
        }
      );

      ensureSuccessfulResponse(response);

      const tasks = readLocalTasks();

      writeLocalTasks(
        tasks.filter((task) => task.id !== id)
      );
    } catch (error) {
      if (error instanceof HttpResponseError) {
        throw error;
      }

      const tasks = readLocalTasks();

      writeLocalTasks(
        tasks.filter((task) => task.id !== id)
      );
    }
  },
};