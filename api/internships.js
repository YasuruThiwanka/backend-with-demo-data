const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/data');

// Input validation middleware (basic)
const validateInternship = (req, res, next) => {
    const { title, companyId, description, durationWeeks, mode } = req.body;
    if (req.method === 'POST') {
        if (!title || !companyId || !description || !durationWeeks || !mode) {
            return res.status(400).json({ message: 'Missing required fields: title, companyId, description, durationWeeks, mode.' });
        }
    }
    next();
};

// GET /api/internships - Get all internships
router.get('/', async (req, res, next) => {
    try {
        const data = await readData();
        res.json(data.internships);
    } catch (err) {
        next(err);
    }
});

// GET /api/internships/:id - Get a single internship by ID
router.get('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const internship = data.internships.find(i => i.id === parseInt(req.params.id));
        if (internship) {
            res.json(internship);
        } else {
            res.status(404).json({ message: 'Internship not found.' });
        }
    } catch (err) {
        next(err);
    }
});

// POST /api/internships - Create a new internship
router.post('/', validateInternship, async (req, res, next) => {
    try {
        const data = await readData();
        // Check if company exists
        const companyExists = data.companies.some(c => c.id === parseInt(req.body.companyId));
        if (!companyExists) {
            return res.status(400).json({ message: 'Company ID does not exist.' });
        }
        const newInternship = {
            id: data.internships.length > 0 ? Math.max(...data.internships.map(i => i.id)) + 1 : 201,
            status: 'open', // Default value
            ...req.body
        };
        data.internships.push(newInternship);
        await writeData(data);
        res.status(201).json(newInternship);
    } catch (err) {
        next(err);
    }
});

// PATCH /api/internships/:id - Update an internship
router.patch('/:id', validateInternship, async (req, res, next) => {
    try {
        const data = await readData();
        const internshipIndex = data.internships.findIndex(i => i.id === parseInt(req.params.id));
        if (internshipIndex === -1) {
            return res.status(404).json({ message: 'Internship not found.' });
        }
        const updatedInternship = { ...data.internships[internshipIndex], ...req.body };
        data.internships[internshipIndex] = updatedInternship;
        await writeData(data);
        res.json(updatedInternship);
    } catch (err) {
        next(err);
    }
});

// DELETE /api/internships/:id - Delete an internship
router.delete('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const newData = data.internships.filter(i => i.id !== parseInt(req.params.id));
        if (newData.length === data.internships.length) {
            return res.status(404).json({ message: 'Internship not found.' });
        }
        data.internships = newData;
        await writeData(data);
        res.status(204).send(); // No content
    } catch (err) {
        next(err);
    }
});

module.exports = router;
