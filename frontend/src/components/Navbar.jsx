import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <header className="navbar">
            <div className="navbar-inner">
                <Link to="/" className="brand">
                    <span className="brand-icon">✳</span>
                    RecipeKeeper
                </Link>

                <nav className="nav-links">
                    <NavLink to="/" end>
                        Explore
                    </NavLink>

                    <NavLink to="/recipes">
                        My Recipes
                    </NavLink>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;