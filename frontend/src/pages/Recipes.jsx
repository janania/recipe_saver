import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";

function Recipes() {
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchRecipes() {
            try {
                const response = await API.get("/recipes");

                setRecipes(
                    [...response.data].sort((a, b) => b.id - a.id)
                );
            } catch (error) {
                setError(
                    error.response?.data?.error ||
                    "Unable to load recipes"
                );
            } finally {
                setLoading(false);
            }
        }

        fetchRecipes();
    }, []);

    function viewRecipe(recipe) {
        setSelectedRecipe(recipe);
        window.scrollTo(0, 0);
    }

    return (
        <>
            <Navbar />

            <main className="cookbook-container">

                {!selectedRecipe && (
                    <>
                        <section className="cookbook-header">
                            <span className="eyebrow">
                                YOUR PERSONAL COLLECTION
                            </span>

                            <h1>My Cookbook</h1>

                            <p>
                                A little collection of everything
                                you love to cook.
                            </p>

                            <Link to="/" className="primary-link">
                                + Add a Recipe
                            </Link>
                        </section>

                        {loading && (
                            <div className="loading-card">
                                <div className="spinner"></div>
                                <p>Loading your cookbook...</p>
                            </div>
                        )}

                        {error && (
                            <p className="error-message">{error}</p>
                        )}

                        {!loading && !error && (
                            <section className="collection-section">

                                <div className="collection-heading">
                                    <h2>Saved recipes</h2>

                                    <span>
                                        {recipes.length}{" "}
                                        {recipes.length === 1
                                            ? "recipe"
                                            : "recipes"}
                                    </span>
                                </div>

                                {recipes.length === 0 ? (
                                    <div className="empty-state">
                                        <span className="empty-icon">♧</span>

                                        <h3>Your cookbook is empty.</h3>

                                        <p>
                                            Find something delicious on
                                            Instagram and save it here.
                                        </p>

                                        <Link
                                            to="/"
                                            className="primary-link"
                                        >
                                            Discover Your First Recipe →
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="recipe-grid">
                                        {recipes.map((recipe, index) => (
                                            <article
                                                className="recipe-card"
                                                key={recipe.id}
                                            >
                                                <div
                                                    className={
                                                        `recipe-cover cover-${index % 3}`
                                                    }
                                                >
                                                    <span>
                                                        {["✳", "❋", "✿"][index % 3]}
                                                    </span>

                                                    <small>RECIPEKEEPER</small>
                                                </div>

                                                <div className="recipe-card-body">
                                                    <h3>{recipe.title}</h3>

                                                    <p>
                                                        {recipe.ingredients.length}
                                                        {" ingredients · "}
                                                        {recipe.instructions.length}
                                                        {" steps"}
                                                    </p>

                                                    <button
                                                        className="view-recipe-button"
                                                        onClick={() =>
                                                            viewRecipe(recipe)
                                                        }
                                                    >
                                                        View Recipe →
                                                    </button>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </section>
                        )}
                    </>
                )}

                {selectedRecipe && (
                    <section className="recipe-detail">

                        <button
                            className="back-button"
                            onClick={() => setSelectedRecipe(null)}
                        >
                            ← Back to My Cookbook
                        </button>

                        <div className="detail-header">
                            <span className="eyebrow">
                                FROM YOUR PERSONAL COOKBOOK
                            </span>

                            <h1>{selectedRecipe.title}</h1>

                            <div className="recipe-meta">
                                <span>
                                    {selectedRecipe.ingredients.length}
                                    {" ingredients"}
                                </span>

                                <span>·</span>

                                <span>
                                    {selectedRecipe.instructions.length}
                                    {" steps"}
                                </span>
                            </div>
                        </div>

                        <div className="detail-content">

                            <div className="detail-ingredients">
                                <h2>Ingredients</h2>

                                <p className="muted">
                                    Everything you'll need.
                                </p>

                                <div className="ingredient-list">
                                    {selectedRecipe.ingredients.map(
                                        (item, index) => (
                                            <label
                                                className="ingredient-item"
                                                key={`${selectedRecipe.id}-${index}`}
                                            >
                                                <input type="checkbox" />
                                                <span>{item}</span>
                                            </label>
                                        )
                                    )}
                                </div>
                            </div>

                            <div className="detail-instructions">
                                <h2>Instructions</h2>

                                <p className="muted">
                                    Let's make something delicious.
                                </p>

                                {selectedRecipe.instructions.map(
                                    (step, index) => (
                                        <div
                                            className="instruction-step"
                                            key={index}
                                        >
                                            <span className="step-number">
                                                {index + 1}
                                            </span>

                                            <p>{step}</p>
                                        </div>
                                    )
                                )}
                            </div>

                        </div>

                        <div className="recipe-source">
                            <span className="eyebrow">
                                RECIPE SOURCE
                            </span>

                            <p>
                                Revisit the original recipe for
                                inspiration and cooking demonstrations.
                            </p>

                            <a
                                href={selectedRecipe.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="primary-link"
                            >
                                View Original Instagram Post ↗
                            </a>
                        </div>

                    </section>
                )}

                <footer className="footer">
                    RecipeKeeper · Made for the love of cooking.
                </footer>

            </main>
        </>
    );
}

export default Recipes;