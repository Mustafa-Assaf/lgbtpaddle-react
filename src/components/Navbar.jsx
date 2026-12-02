
import { Link } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

function Navbar() {
    const { isLoggedIn, user, logOutUser } = useContext(AuthContext)

    if (!isLoggedIn) {
        return null
    }

    return (
        <nav className="bg-white px-8 py-4 shadow-sm">
            <div className="flex justify-between items-center">

                <Link to="/profile">
                    <img
                        src="/PadelGBT.png"
                        alt="PadelGBT Amsterdam"
                        className="w-44 h-auto"
                    />
                </Link>

                <div className="flex items-center gap-6">

                    <Link
                        to="/sessions"
                        className="text-gray-700 hover:text-[#0877B9]"
                    >
                        Upcoming Games
                    </Link>

                    <Link
                        to="/championship"
                        className="text-gray-700 hover:text-[#0877B9]"
                    >
                        Championship
                    </Link>

                    {user?.role === "admin" && (
                        <Link
                            to="/admin"
                            className="text-gray-700 hover:text-[#0877B9]"
                        >
                            Admin
                        </Link>
                    )}

                    <Link
                        to="/profile"
                        className="text-[#0877B9] text-xl"
                    >
                        👤
                    </Link>

                    <button
                        onClick={logOutUser}
                        className="bg-[#0877B9] hover:bg-[#06649D] text-white px-5 py-2 rounded-lg"
                    >
                        Log out
                    </button>

                </div>

            </div>
        </nav>
    )
}

export default Navbar

