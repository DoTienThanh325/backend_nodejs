const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');

router.get('/get-all', blogController.getAll);
router.get("/:slug/get-info", blogController.getBySlug);
router.put('/:slug/update-info', blogController.updateBySlug);
router.post('/:slug/add-comment', blogController.addCommentBySlug);
router.post('/create', blogController.createBlog);

module.exports = router;