const Recipe = require('../models/Recipe');

exports.createRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.create(req.body);
    res.status(201).json(recipe);
  } catch (e) { next(e); }
};

exports.getRecipes = async (req, res, next) => {
  try {
    const list = await Recipe.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (e) { next(e); }
};

exports.getRecipeById = async (req, res, next) => {
  try {
    const r = await Recipe.findById(req.params.id);
    if (!r) return res.status(404).json({ error: 'Recipe not found' });
    res.json(r);
  } catch (e) { next(e); }
};

exports.updateRecipe = async (req, res, next) => {
  try {
    const r = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!r) return res.status(404).json({ error: 'Recipe not found' });
    res.json(r);
  } catch (e) { next(e); }
};

exports.deleteRecipe = async (req, res, next) => {
  try {
    const r = await Recipe.findByIdAndDelete(req.params.id);
    if (!r) return res.status(404).json({ error: 'Recipe not found' });
    res.json({ message: 'Recipe deleted' });
  } catch (e) { next(e); }
};
