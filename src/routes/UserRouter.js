const express = require('express');
const router = express.Router();
const userController = require("../controllers/userController");

router.get('/get-all', userController.findAll);
router.post('/login', userController.login);
router.post('/register', userController.register);

module.exports = router;