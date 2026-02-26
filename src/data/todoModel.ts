import fs from "fs";
import path from "path";

const filePath =
    path.join(__dirname, "todos.json");


export function getTodos() {

    const data =
        fs.readFileSync(filePath, "utf-8");

    return JSON.parse(data);

}


export function addTodo(name: string) {

    const todos = getTodos();

    todos.push({
        id: Date.now(),
        name
    });

    fs.writeFileSync(
        filePath,
        JSON.stringify(todos, null, 2)
    );

}


export function deleteTodo(id: number) {

    let todos = getTodos();

    todos =
        todos.filter((t: any) =>
            t.id !== id
        );

    fs.writeFileSync(
        filePath,
        JSON.stringify(todos, null, 2)
    );

}