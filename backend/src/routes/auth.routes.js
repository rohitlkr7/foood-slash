const express =require('express');
const { Regestration, Login } = require('../controllers/auth.controller');

const router = express.Router();

router.post('/user/register', authController.Regestration);
router.post('/user/login',authController.Login);



module.exports =router;