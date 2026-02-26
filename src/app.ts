import express from "express";
import path from "path";
import session from "express-session";

import { requireLogin } from "./middleware/requireLogin";

import {
  showLogin,
  login,
  logout
} from "./controllers/authController";

import {
  showTodos,
  add,
  remove
} from "./controllers/todoController";

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "../public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));


app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 3600000
  }
}));

app.get("/", showLogin);

app.post("/login", login);

app.get("/todos", requireLogin, showTodos);

app.post("/add", requireLogin, add);

app.post("/delete", requireLogin, remove);

app.post("/logout", requireLogin, logout);


app.listen(3000);