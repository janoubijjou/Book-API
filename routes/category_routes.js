import {getAllCategories,addCategory} from '../controllers/category_controller.js';
import express from "express";
const carouter = express.Router();
carouter.route("/")
    .get(getAllCategories)
    .post(addCategory);
export default carouter;