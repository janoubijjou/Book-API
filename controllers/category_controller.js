import category from '../models/Category.js';
export async function getAllCategories(req, res) {
  try {
    const categories = await category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
}
export async function addCategory(req, res) {
  try {
    const newCategory = new category(req.body);
    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    res.status(400).json({ message: 'Erreur lors de l\'ajout de la catégorie' });
  }
}