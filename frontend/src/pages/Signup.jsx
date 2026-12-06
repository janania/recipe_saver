import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSignup(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await API.post("/auth/signup", {
                username,
                email,
                password
            });

            navigate("/login");
        } catch (error) {
            setError(
                error.response?.data?.error || "Signup failed"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">

            <div className="auth-brand">
                <span className="brand-icon">✳</span>
                RecipeKeeper
            </div>

            <section className="auth-card">

                <span className="eyebrow">
                    MAKE SOMETHING DELICIOUS
                </span>

                <h1>Start your cookbook.</h1>

                <p className="auth-description">
                    A beautiful home for all the recipes you love.
                </p>

                <form
                    className="auth-form"
                    onSubmit={handleSignup}
                >
                    <div className="form-group">
                        <label htmlFor="username">
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            placeholder="Your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="At least 8 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button
                        className="auth-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating account..."
                            : "Create my account →"}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <Link to="/login">Log in</Link>
                </p>

            </section>

            <p className="auth-footer">
                Made for the love of cooking.
            </p>

        </main>
    );
}

export default Signup;