const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/data');

// Input validation middleware (basic)
const validateCompany = (req, res, next) => {
    const { name, industry, contactEmail } = req.body;
    if (req.method === 'POST') {
        if (!name || !industry || !contactEmail) {
            return res.status(400).json({ message: 'Missing required fields: name, industry, contactEmail.' });
        }
    }
    next();
};

// GET /api/companies - Get all companies
router.get('/', async (req, res, next) => {
    try {
        const data = await readData();
        res.json(data.companies);
    } catch (err) {
        next(err);
    }
});

// GET /api/companies/:id - Get a single company by ID
router.get('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const company = data.companies.find(c => c.id === parseInt(req.params.id));
        if (company) {
            res.json(company);
        } else {
            res.status(404).json({ message: 'Company not found.' });
        }
    } catch (err) {
        next(err);
    }
});

// POST /api/companies - Create a new company
router.post('/', validateCompany, async (req, res, next) => {
    try {
        const data = await readData();
        const newCompany = {
            id: data.companies.length > 0 ? Math.max(...data.companies.map(c => c.id)) + 1 : 101,
            openRoles: 0, // Default value
            ...req.body
        };
        data.companies.push(newCompany);
        await writeData(data);
        res.status(201).json(newCompany);
    } catch (err) {
        next(err);
    }
});

// PATCH /api/companies/:id - Update a company
router.patch('/:id', validateCompany, async (req, res, next) => {
    try {
        const data = await readData();
        const companyIndex = data.companies.findIndex(c => c.id === parseInt(req.params.id));
        if (companyIndex === -1) {
            return res.status(404).json({ message: 'Company not found.' });
        }
        const updatedCompany = { ...data.companies[companyIndex], ...req.body };
        data.companies[companyIndex] = updatedCompany;
        await writeData(data);
        res.json(updatedCompany);
    } catch (err) {
        next(err);
    }
});

// DELETE /api/companies/:id - Delete a company
router.delete('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const newData = data.companies.filter(c => c.id !== parseInt(req.params.id));
        if (newData.length === data.companies.length) {
            return res.status(404).json({ message: 'Company not found.' });
        }
        // Optional: also delete related internships and applications
        data.companies = newData;
        await writeData(data);
        res.status(204).send(); // No content
    } catch (err) {
        next(err);
    }
});

module.exports = router;
