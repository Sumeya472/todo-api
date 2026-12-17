import express from "express";
import requireKey from "../middleware/requireKey.js";

const router = express.Router();

let todos = [
  {
    id: 1,
    title: "Learn Express",
    done: false,
  },
];

let nextId = 2;

router.get("/", (req, res) => {
  const done = req.query.done;

  if (done === "true") {
    return res.json(todos.filter((todo) => todo.done === true));
  }

  if (done === "false") {
    return res.json(todos.filter((todo) => todo.done === false));
  }

  res.json(todos);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  res.json(todo);
});

router.post("/", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string") {
    return res.status(400).json({
      error: "title is required",
    });
  }

  const trimmedTitle = title.trim();

  if (trimmedTitle.length < 3) {
    return res.status(400).json({
      error: "title must be at least 3 characters",
    });
  }

  const newTodo = {
    id: nextId,
    title: trimmedTitle,
    done: false,
  };

  todos.push(newTodo);
  nextId++;

  res.status(201).json(newTodo);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  const { title, done } = req.body;

  if (Object.hasOwn(req.body, "title")) {
    if (typeof title !== "string") {
      return res.status(400).json({
        error: "title is required",
      });
    }

    const trimmedTitle = title.trim();

    if (trimmedTitle.length < 3) {
      return res.status(400).json({
        error: "title must be at least 3 characters",
      });
    }

    todo.title = trimmedTitle;
  }

  if (Object.hasOwn(req.body, "done")) {
    if (typeof done !== "boolean") {
      return res.status(400).json({
        error: "done must be true or false",
      });
    }

    todo.done = done;
  }

  res.json(todo);
});

router.delete("/:id", requireKey, (req, res) => {
  const id = Number(req.params.id);

  const todoIndex = todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  todos.splice(todoIndex, 1);

  res.status(204).send();
});

export default router;
