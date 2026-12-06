import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleLogin(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            navigate("/");
        } catch (error) {
            setError(
                error.response?.data?.error || "Login failed"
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
                    YOUR PERSONAL DIGITAL COOKBOOK
                </span>

                <h1>Welcome back.</h1>

                <p className="auth-description">
                    Your favorite recipes are waiting for you.
                </p>

                <form
                    className="auth-form"
                    onSubmit={handleLogin}
                >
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
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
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
                        {loading ? "Logging in..." : "Log in →"}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <Link to="/signup">Sign up</Link>
                </p>

            </section>

            <p className="auth-footer">
                Made for the love of cooking.
            </p>

        </main>
    );
}

export default Login;