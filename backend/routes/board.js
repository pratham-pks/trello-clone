const router = require("express").Router();
const Board = require("../models/Board");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

// ⭐ CREATE BOARD (Protected)
router.post("/", auth, async (req, res) => {
    try {
        const board = await Board.create({
            title: req.body.title,
            userId: req.userId
        });

        res.json(board);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ⭐ GET LOGGED-IN USER BOARDS (Protected)
router.get("/", auth, async (req, res) => {
    try {
        const boards = await Board.find({ userId: req.userId });
        res.json(boards);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ⭐ DELETE BOARD + ALL ITS TASKS (Important Logic)
router.delete("/:id", auth, async (req, res) => {
    try {
        await Task.deleteMany({ boardId: req.params.id });
        await Board.findByIdAndDelete(req.params.id);

        res.json("Board and all tasks deleted");
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;