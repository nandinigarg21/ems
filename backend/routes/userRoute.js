const express = require("express");
const router = express.Router();

const userController = require('../controller/userController');

router.post('/signup', userController.registerUser);
router.post('/login', userController.loginUser);
router.get('/getAllEmployees', userController.getAllEmployee)

module.exports = router;