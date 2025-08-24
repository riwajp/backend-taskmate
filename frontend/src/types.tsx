export interface AuthState {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
}

export type Task = { id: string; title: string; done: boolean };

export interface StoreState {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  updateTask: (id: string, title: string) => void;
  deleteTask: (id: string) => void;
}
