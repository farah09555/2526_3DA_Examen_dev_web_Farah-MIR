import { Router } from "express"
import {
	getRecipes,
	getRecipeById,
	createRecipe,
	updateRecipe,
	deleteRecipe,
	searchRecipes,
} from "../controllers/recipesController.js"

const router = Router()

// BONUS search (mets-le AVANT "/:id" sinon ça match pas)
router.get("/search", searchRecipes)

// CRUD
router.get("/", getRecipes)
router.get("/:id", getRecipeById)
router.post("/", createRecipe)
router.put("/:id", updateRecipe)
router.delete("/:id", deleteRecipe)

export default router
