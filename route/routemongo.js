const express = require('express');
const router = express.Router();

const studentController = require('../controller/mongocontroller');
const logger = require('../middleware/middlewaremongo');

router.get('/', logger, studentController.getStudents);
router.post('/add', logger, studentController.addStudent);

// ✅ PUT route (THIS WAS MISSING / WRONG)
router.put('/update/:id', logger, studentController.updateStudent);

module.exports = router;

