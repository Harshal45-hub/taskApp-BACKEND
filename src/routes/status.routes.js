const express = require('express')
const router = express.Router()
const {
  createStatus,
  getStatuses,
  getStatusById,
  updateStatus,
  deleteStatus,
} = require('../controllers/status.controller')
const { protect } = require('../middlewares/auth.middleware')

// All status routes require authentication
router.use(protect)

router.route('/')
  .post(createStatus)
  .get(getStatuses)

router.route('/:id')
  .get(getStatusById)
  .patch(updateStatus)
  .delete(deleteStatus)

module.exports = router
