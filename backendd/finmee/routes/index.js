var express = require('express');
var router = express.Router();
const Todo = require("../models/Todo"); // ✅ CORRECT PATH

router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);   // MUST be array
});


// POST create todo
router.post("/", async (req, res) => {
  const todo = new Todo({ title: req.body.title });
  await todo.save();
  res.json(todo);
});

// PUT update todo
router.put("/:id", async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(todo);
});

// DELETE todo
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});

module.exports = router;
