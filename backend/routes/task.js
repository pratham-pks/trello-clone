const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

// ⭐ CREATE TASK (Protected)
router.post("/", auth, async (req, res) => {
    try {
        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            dueDate: req.body.dueDate,
            boardId: req.body.boardId   // board already belongs to user
        });

        res.json(task);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ⭐ GET TASKS OF A BOARD (Protected)
router.get("/:boardId", auth, async (req, res) => {
    try {
        const tasks = await Task.find({ boardId: req.params.boardId });
        res.json(tasks);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ⭐ UPDATE TASK STATUS (Drag & Drop Protected)
router.put("/:id", auth, async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );

        res.json(task);
    } catch (err) {
        res.status(500).json(err);
    }
});
// ⭐ DELETE TASK
router.delete("/:id", auth, async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json("Task deleted");
    } catch (err) {
        res.status(500).json(err);
    }
});
module.exports = router;