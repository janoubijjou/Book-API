import express from 'express';
import { loginUser, registerUser } from '../controllers/user_controller.js';

const lorouter = express.Router();

lorouter.post('/register', registerUser);
lorouter.post('/login', loginUser);

export default lorouter;