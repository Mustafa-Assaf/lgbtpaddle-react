
import { Link } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

function Navbar() {
    const { isLoggedIn, user, logOutUser } = useContext(AuthContext)

    if (!isLoggedIn) {
        return null
    }

    return (
        <nav className="bg-[#073B3A] text-white px-8 py-5">
            <div className="flex justify-between items-center">

                <Link to="/" className="text-2xl font-bold">
                    🎾 Paddle Club
                </Link>

                <div className="flex items-center gap-6">
                    <Link to="/profile">Dashboard</Link>
                    <Link to="/sessions">Upcoming Games</Link>
                    <Link to="/championship">Championship</Link>

                    {user?.role === "admin" && (
                        <Link to="/admin">Admin</Link>
                    )}

                    <span>{user?.name}</span>

                    <button onClick={logOutUser}>
                        Log out
                    </button>
                </div>

            </div>
        </nav>
    )
}

export default Navbar

  