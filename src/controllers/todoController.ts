import { Request, Response } from "express";
import {
    getTodos,
    addTodo,
    deleteTodo
} from "../data/todoModel";


export function showTodos(
    req: Request,
    res: Response
) {

    res.render("list", {

        listTitle: "Today",

        items: getTodos(),

        username: req.session.username

    });

}


export function add(
    req: Request,
    res: Response
) {

    const name =
        (req.body.newItem ?? "")
            .toString()
            .trim();

    if (name)
        addTodo(name);

    res.redirect("/todos");

}


export function remove(
    req: Request,
    res: Response
) {

    const id =
        Number(req.body.checkbox);

    if (!Number.isNaN(id))
        deleteTodo(id);

    res.redirect("/todos");

}