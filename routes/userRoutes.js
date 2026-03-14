const express = require('express');
const {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');

const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes below require login
router.use(protect);

router
    .route('/')
    .get(authorize('employer', 'supervisor'), getUsers)
    .post(authorize('employer'), createUser);

router
    .route('/:id')
    .get(getUser)
    .put(updateUser)
    .delete(authorize('employer'), deleteUser);

module.exports = router;
