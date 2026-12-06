import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";

function Home() {
    const [url, setUrl] = useState("");
    const [recipe, setRecipe] = useState(null);
    const [recentRecipes, setRecentRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchRecipes() {
            try {
                const response = await API.get("/recipes");

                setRecentRecipes(
                    [...response.data]
                        .sort((a, b) => b.id - a.id)
                        .slice(0, 3)
                );
            } catch (error) {
                console.error("Unable to load recipes");
            }
        }

        fetchRecipes();
    }, []);

    async function scrapeRecipe(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        setRecipe(null);

        try {
            const response = await API.post(
                "/recipes/from-instagram",
                { url: url.trim() }
            );

            const newRecipe = response.data.recipe;

            setRecipe(newRecipe);
            setRecentRecipes((previous) =>
                [newRecipe, ...previous].slice(0, 3)
            );

            setUrl("");
        } catch (error) {
            setError(
                error.response?.data?.error ||
                "Unable to extract recipe. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Navbar />

            <main className="home-container">

                <section className="hero">
                    <span className="eyebrow">
                        YOUR PERSONAL DIGITAL COOKBOOK
                    </span>

                    <h1>
                        From your feed
                        <br />
                        to your kitchen.
                    </h1>

                    <p className="hero-description">
                        Save the recipes you love without scrolling
                        through endless captions. Paste an Instagram
                        link and let us do the rest.
                    </p>

                    <form
                        className="extract-form"
                        onSubmit={scrapeRecipe}
                    >
                        <input
                            type="url"
                            placeholder="Paste an Instagram recipe link..."
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading
                                ? "Extracting..."
                                : "Extract Recipe →"}
                        </button>
                    </form>

                    <p className="ai-label">
                        ✦ AI-powered recipe extraction
                    </p>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}
                </section>

                {loading && (
                    <section className="loading-card">
                        <div className="spinner"></div>
                        <h3>Preparing your recipe...</h3>
                        <p>
                            Retrieving the Instagram caption and
                            organizing your ingredients and instructions.
                        </p>
                    </section>
                )}

                {recipe && (
                    <section className="recipe-result">
                        <span className="success-label">
                            ✓ Saved to your cookbook
                        </span>

                        <h2>{recipe.title}</h2>

                        <div className="recipe-content">
                            <div className="ingredients-section">
                                <h3>Ingredients</h3>

                                <ul>
                                    {recipe.ingredients.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="instructions-section">
                                <h3>Instructions</h3>

                                <ol>
                                    {recipe.instructions.map((step, index) => (
                                        <li key={index}>{step}</li>
                                    ))}
                                </ol>
                            </div>
                        </div>

                        <Link
                            to="/recipes"
                            className="primary-link"
                        >
                            View My Cookbook →
                        </Link>
                    </section>
                )}

                <section className="recent-section">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">
                                MADE FOR YOUR KITCHEN
                            </span>
                            <h2>Your cookbook</h2>
                        </div>

                        <Link to="/recipes">
                            View all →
                        </Link>
                    </div>

                    {recentRecipes.length === 0 ? (
                        <div className="empty-state">
                            <span className="empty-icon">♧</span>
                            <h3>Your cookbook starts here.</h3>
                            <p>
                                Extract your first recipe and start
                                building your personal collection.
                            </p>
                        </div>
                    ) : (
                        <div className="recipe-grid">
                            {recentRecipes.map((item, index) => (
                                <article
                                    className="recipe-card"
                                    key={item.id}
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
                                        <h3>{item.title}</h3>

                                        <p>
                                            {item.ingredients.length} ingredients
                                            {" · "}
                                            {item.instructions.length} steps
                                        </p>

                                        <Link to="/recipes">
                                            View cookbook →
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                <footer className="footer">
                    RecipeKeeper · Made for the love of cooking.
                </footer>

            </main>
        </>
    );
}

export default Home;