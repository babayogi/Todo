const express = require("express");
const router = express.Router();

const { createTodo } = require("../controolers/createTodo");
const { getTodo, getTodoById } = require("../controolers/getTodo");
const { updateTodo } = require("../controolers/updateTodo");
const { deleteTodo } = require("../controolers/deleteTodo");

router.post("/createTodo", createTodo);
router.get("/getTodos", getTodo);
router.get("/getTodo/:id", getTodoById);
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);

module.exports = router;
