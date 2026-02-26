export interface User {
  id: number;
  username: string;
  password: string;
}

export interface Todo {
  id: number;
  name: string;
}

export const seedUsers: User[] = [
  { id: 1, username: "admin", password: "1234" },
  { id: 2, username: "user", password: "1234" },
  { id: 3, username: "lucas", password: "password" }
];

export let todoItems: Todo[] = [
  { id: 1, name: "Buy milk" },
  { id: 2, name: "Study TypeScript" }
];

export function addTodo(name: string) {
  todoItems.push({
    id: Date.now(),
    name
  });
}

export function deleteTodo(id: number) {
  todoItems = todoItems.filter(t => t.id !== id);
}