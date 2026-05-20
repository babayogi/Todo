const { log } = require("console");
const Todo = require("../models/Todo");

exports.getTodo = async (req, res) => {
  try {
    const todos = await Todo.find({});
    res.status(200).json({
      success: true,
      data: todos,
      message: "entire data fetch",
    });
  } catch (error) {
    console.log(error);
  }
};

exports.getTodoById = async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findById({ _id: id });
    if (!todo) {
      res.status(400).json({
        success: false,
        message: "no data found",
      });
    }
    res.status(200).json({
      success: true,
      data: todo,
      message: "data found with particular id",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Something wrong",
    });
  }
};
