const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const validate = require('../middleware/validationMiddleware');

const controller = require('../controllers/activityController');

// GET activities
router.get('/activities', auth, controller.getActivities);

// CREATE activity (admin)
router.post(
  '/activities',
  auth,
  role('admin'),
  validate,
  controller.createActivity
);

// UPDATE activity (admin)
router.put(
  '/activities/:id',
  auth,
  role('admin'),
  validate,
  controller.updateActivity
);

router.post('/activities/:id/join', auth, role('mahasiswa'), controller.joinActivity);

module.exports = router;

console.log('auth:', typeof auth);
console.log('role:', typeof role);
console.log('validate:', typeof validate);
console.log('create:', typeof controller.createActivity);
