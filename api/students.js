const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/data');

// Input validation middleware (basic)
const validateStudent = (req, res, next) => {
    const { name, email, department, year, status } = req.body;
    if (req.method === 'POST') {
        if (!name || !email || !department || !year || !status) {
            return res.status(400).json({ message: 'Missing required fields: name, email, department, year, status.' });
        }
    }
    // For PATCH, we don't require all fields, but we could add more specific validation
    next();
};

// GET /api/students - Get all students
router.get('/', async (req, res, next) => {
    try {
        const data = await readData();
        res.json(data.students);
    } catch (err) {
        next(err);
    }
});

// GET /api/students/:id - Get a single student by ID
router.get('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const student = data.students.find(s => s.id === parseInt(req.params.id));
        if (student) {
            res.json(student);
        } else {
            res.status(404).json({ message: 'Student not found.' });
        }
    } catch (err) {
        next(err);
    }
});

// POST /api/students - Create a new student
router.post('/', validateStudent, async (req, res, next) => {
    try {
        const data = await readData();
        const newStudent = {
            id: data.students.length > 0 ? Math.max(...data.students.map(s => s.id)) + 1 : 1,
            ...req.body
        };
        data.students.push(newStudent);
        await writeData(data);
        res.status(201).json(newStudent);
    } catch (err) {
        next(err);
    }
});

// PATCH /api/students/:id - Update a student
router.patch('/:id', validateStudent, async (req, res, next) => {
    try {
        const data = await readData();
        const studentIndex = data.students.findIndex(s => s.id === parseInt(req.params.id));
        if (studentIndex === -1) {
            return res.status(404).json({ message: 'Student not found.' });
        }
        const updatedStudent = { ...data.students[studentIndex], ...req.body };
        data.students[studentIndex] = updatedStudent;
        await writeData(data);
        res.json(updatedStudent);
    } catch (err) {
        next(err);
    }
});

// DELETE /api/students/:id - Delete a student
router.delete('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const newData = data.students.filter(s => s.id !== parseInt(req.params.id));
        if (newData.length === data.students.length) {
            return res.status(404).json({ message: 'Student not found.' });
        }
        data.students = newData;
        await writeData(data);
        res.status(204).send(); // No content
    } catch (err) {
        next(err);
    }
});

module.exports = router;
