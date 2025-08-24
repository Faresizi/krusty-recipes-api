const router = require('express').Router();
const ctrl = require('../controllers/recipeController');
const { authRequired, requireRole } = require('../middleware/auth');

// Public: list & read
router.get('/', ctrl.getRecipes);
router.get('/:id', ctrl.getRecipeById);

// Protected: create/update/delete (admins & chefs can write)
router.post('/', authRequired, requireRole('admin', 'chef'), ctrl.createRecipe);
router.patch('/:id', authRequired, requireRole('admin', 'chef'), ctrl.updateRecipe);
router.delete('/:id', authRequired, requireRole('admin'), ctrl.deleteRecipe);

module.exports = router;
