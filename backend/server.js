require("dotenv").config();
const recipeRoutes = require("./routes/recipes");
const authRoutes = require("./routes/auth");
const sequelize = require("./config/database");
require("./models");
const extractRecipe = require("./services/geminiService");
const scrapeInstagram = require("./services/scraperService");

const express = require("express");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());


// Register routes
app.use("/auth", authRoutes);
app.use("/recipes", recipeRoutes);


app.get("/", (req, res) => {
    res.json({
        message: "Instagram Recipe Saver API running"
    });
});


app.post("/test-scrape", async (req, res) => {

    try {

        const caption = await scrapeInstagram(
            req.body.url
        );


        const recipe = await extractRecipe(
            caption
        );


        res.json(recipe);


    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});


const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);

    try {
        await sequelize.sync();
        console.log("Database connected");
    } catch(error) {
        console.error("Database error:", error);
    }
});