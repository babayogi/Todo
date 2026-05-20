const { log } = require("console");
const Todo = require("../models/Todo");

exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    await Todo.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "deleted",
    });
  } catch (error) {
    console.log(error);
  }
};
