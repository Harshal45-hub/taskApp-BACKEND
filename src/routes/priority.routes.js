const express = require('express')
const router = express.Router()
const {
  createPriority,
  getPriorities,
  getPriorityById,
  updatePriority,
  deletePriority,
} = require('../controllers/priority.controller')
const { protect } = require('../middlewares/auth.middleware')

// All priority routes require authentication
router.use(protect)

router.route('/')
  .post(createPriority)
  .get(getPriorities)

router.route('/:id')
  .get(getPriorityById)
  .patch(updatePriority)
  .delete(deletePriority)

module.exports = router
