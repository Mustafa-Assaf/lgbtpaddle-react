

import { Link } from "react-router-dom"

function Home() {
    return (

        <div className="bg-gray-50 text-gray-900 min-h-screen p-8">

            {/* Welcome Section */}

            <div className="mb-8">

                <h1 className="text-3xl font-bold mb-3">
                    Welcome to Paddle Club!
                </h1>

                <p className="text-gray-500 text-lg">
                    Find your next game, meet new players and become part of the community!
                </p>

            </div>


            {/* Community Image */}

            <div className="mb-10">

                <img
                    className="w-full h-72 rounded-xl object-cover"
                    src="/paddle-group.jpg"
                    alt="Paddle Club community"
                />

            </div>


            {/* Explore Section */}

            <h2 className="text-2xl font-bold mb-6">
                Explore Paddle Club
            </h2>


            {/* Navigation Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <Link to="/sessions">

                    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-green-600 transition">

                        <h3 className="text-xl font-bold mb-3">
                            Upcoming Games
                        </h3>

                        <p className="text-gray-500">
                            Explore upcoming games and find a session that suits your level.
                        </p>

                    </div>

                </Link>


                <Link to="/profile">

                    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-green-600 transition">

                        <h3 className="text-xl font-bold mb-3">
                            My Dashboard
                        </h3>

                        <p className="text-gray-500">
                            Manage your bookings and keep track of your upcoming games.
                        </p>

                    </div>

                </Link>


                <Link to="/championship">

                    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-green-600 transition">

                        <h3 className="text-xl font-bold mb-3">
                            Championship Board
                        </h3>

                        <p className="text-gray-500">
                            Check the standings, match results and see who's leading the club.
                        </p>

                    </div>

                </Link>


                <Link to="/admin">

                    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-green-600 transition">

                        <h3 className="text-xl font-bold mb-3">
                            Manage Games
                        </h3>

                        <p className="text-gray-500">
                            Manage sessions, update match results and organise the club.
                        </p>

                    </div>

                </Link>

            </div>

        </div>
    )
}

export default Home
