const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/data');

// GET /api/applications - Get all applications
router.get('/', async (req, res, next) => {
    try {
        const data = await readData();
        let applications = data.applications;

        // Handle the expand query parameter
        if (req.query.expand === '1') {
            applications = applications.map(app => {
                const student = data.students.find(s => s.id === app.studentId);
                const internship = data.internships.find(i => i.id === app.internshipId);
                const company = internship ? data.companies.find(c => c.id === internship.companyId) : null;

                return {
                    ...app,
                    student: student || null,
                    internship: internship || null,
                    company: company || null
                };
            });
        }

        res.json(applications);
    } catch (err) {
        next(err);
    }
});

// GET /api/applications/:id - Get a single application by ID
router.get('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const application = data.applications.find(a => a.id === parseInt(req.params.id));
        if (application) {
            res.json(application);
        } else {
            res.status(404).json({ message: 'Application not found.' });
        }
    } catch (err) {
        next(err);
    }
});

// POST /api/applications - Create a new application
router.post('/', async (req, res, next) => {
    try {
        const { studentId, internshipId, notes } = req.body;
        if (!studentId || !internshipId) {
            return res.status(400).json({ message: 'Missing required fields: studentId, internshipId.' });
        }

        const data = await readData();
        const studentExists = data.students.some(s => s.id === parseInt(studentId));
        const internshipExists = data.internships.some(i => i.id === parseInt(internshipId));

        if (!studentExists || !internshipExists) {
            return res.status(400).json({ message: 'Invalid studentId or internshipId.' });
        }

        const newApplication = {
            id: data.applications.length > 0 ? Math.max(...data.applications.map(a => a.id)) + 1 : 301,
            studentId,
            internshipId,
            appliedAt: new Date().toISOString(),
            status: 'pending',
            notes: notes || ''
        };

        data.applications.push(newApplication);
        await writeData(data);
        res.status(201).json(newApplication);
    } catch (err) {
        next(err);
    }
});

// PATCH /api/applications/:id - Update an application (e.g., change status)
router.patch('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const appIndex = data.applications.findIndex(a => a.id === parseInt(req.params.id));
        if (appIndex === -1) {
            return res.status(404).json({ message: 'Application not found.' });
        }
        const updatedApplication = { ...data.applications[appIndex], ...req.body };
        data.applications[appIndex] = updatedApplication;
        await writeData(data);
        res.json(updatedApplication);
    } catch (err) {
        next(err);
    }
});

// DELETE /api/applications/:id - Delete an application
router.delete('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const newData = data.applications.filter(a => a.id !== parseInt(req.params.id));
        if (newData.length === data.applications.length) {
            return res.status(404).json({ message: 'Application not found.' });
        }
        data.applications = newData;
        await writeData(data);
        res.status(204).send();
    } catch (err) {
        next(err);
    }
});

module.exports = router;
