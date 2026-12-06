const express = require("express");
const { Recipe } = require("../models");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();
router.use(authenticateToken);


// Save a recipe
router.post("/save", async (req, res) => {

    try {

        const {
        title,
        instagramUrl,
        ingredients,
        instructions
    } = req.body;


        const recipe = await Recipe.create({
            title,
            instagramUrl,
            ingredients,
            instructions,
            UserId: req.user.id
        });


        res.status(201).json({
            message: "Recipe saved successfully",
            recipe
        });


    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});


// Get all recipes for a user
router.get("/", async (req, res) => {

    try {

        const recipes = await Recipe.findAll({
            where: {
                UserId: req.user.id
            }
        });


        res.json(recipes);


    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});

// Extract recipe from Instagram and save
router.post("/from-instagram", async (req, res) => {

    try {

        const { url } = req.body;


        const scrapeInstagram = require("../services/scraperService");
        const extractRecipe = require("../services/geminiService");


        // Get Instagram caption
        const caption = await scrapeInstagram(url);


        // Extract ingredients/instructions
        const recipeData = await extractRecipe(caption);


        // Save recipe
        const recipe = await Recipe.create({

            title: recipeData.title || "Instagram Recipe",

            instagramUrl: url,

            ingredients: recipeData.ingredients,

            instructions: recipeData.instructions,

            UserId: req.user.id

        });


        res.status(201).json({
            message: "Recipe extracted and saved",
            recipe
        });


    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});


module.exports = router;