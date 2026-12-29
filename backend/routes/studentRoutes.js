
const express = require("express");
const router = express.Router();

const Student = require("../models/student");

// CREATE
router.post("/", async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json({
            message: "Student Added Successfully",
            student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// READ ALL
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ BY ID
router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student Not Found" });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student Not Found" });
        }

        res.status(200).json({
            message: "Student Updated Successfully",
            student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student Not Found" });
        }

        res.status(200).json({
            message: "Student Deleted Successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
