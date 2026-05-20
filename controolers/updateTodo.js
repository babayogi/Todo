const { log } = require("console");
const Todo = require("../models/Todo");

exports.updateTodo = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description } = req.body;

    const todo = await Todo.findByIdAndUpdate(
      { _id: id },
      { title, description, updatedAt: Date.now() },
    );

    res.status(200).json({
      success: true,
      data: todo,
      message: "updated todos",
    });
  } catch (error) {
    console.log(error);
  }
};
