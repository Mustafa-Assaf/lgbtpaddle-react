import { Link } from "react-router-dom"

function Navbar() {
    return (
        <nav className="bg-[#073B3A] text-white p-6">

            <div className="flex justify-between items-center">

                <h2 className="text-xl font-bold">Paddle Club</h2>

                <div className="flex gap-6">

                    <Link to="/">Home</Link>

                    <Link to="/sessions">Upcoming Games</Link>

                    <Link to="/championship">Championship</Link>

                    <Link to="/login">Login</Link>

                </div>

            </div>

        </nav>
    )
}

export default Navbar
  