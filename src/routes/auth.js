const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');
const auth = require('../middlewares/auth');

// Ruta para registro
router.post('/register', controller.register);

// Ruta para login
router.post('/login', controller.login);

//Ruta para obtener info del usuario
router.get('/user/info', auth.validateToken, controller.getInfo);

//Ruta para actualizar usuario
router.put('/user/update', auth.validateToken, controller.updateUser);

//Ruta para eliminar usuario
router.delete('/user/delete', auth.validateToken, controller.deleteUser);
module.exports = router;
