
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
    const { isLoggedIn, user, logOutUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logOutUser();
        navigate("/login", { replace: true });
    };

    if (!isLoggedIn) {
        return null;
    }

    const navLinkStyle = ({ isActive }) => {
        return `relative py-2 font-medium transition-all duration-300
        hover:text-[#0877B9]
        after:content-[''] after:absolute after:left-0 after:bottom-0
        after:h-[2px] after:bg-[#0877B9] after:transition-all after:duration-300
        ${isActive
            ? "text-[#0877B9] after:w-full"
            : "text-gray-700 after:w-0 hover:after:w-full"
        }`;
    };

    return (
        <nav className="bg-white px-8 py-4 shadow-sm sticky top-0 z-50">
            <div className="flex justify-between items-center">

                <Link to="/profile">
                    <img
                        src="/PadelGBT.png"
                        alt="PadelGBT Amsterdam"
                        className="w-44 h-auto transition-transform duration-300 hover:scale-105"
                    />
                </Link>

                <div className="flex items-center gap-6">

                    <NavLink to="/sessions" className={navLinkStyle}>
                        Upcoming Games
                    </NavLink>

                    <NavLink to="/championship" className={navLinkStyle}>
                        Championship
                    </NavLink>

                    {user?.role === "admin" && (
                        <NavLink to="/admin" className={navLinkStyle}>
                            Admin
                        </NavLink>
                    )}

                    <Link
                        to="/profile"
                        className="flex items-center justify-center w-10 h-10 rounded-full text-xl transition-all duration-300 hover:bg-blue-50 hover:text-[#0877B9] hover:scale-110"
                    >
                        👤
                    </Link>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="bg-[#0877B9] hover:bg-[#06649D] text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                    >
                        Log out
                    </button>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
