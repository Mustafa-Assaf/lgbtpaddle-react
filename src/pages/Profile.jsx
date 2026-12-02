
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

function Profile() {
    const { user } = useContext(AuthContext)

    return (
        <div className="min-h-screen bg-gray-50 px-8 py-10">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Hey {user?.name} 👋
                </h1>

                <p className="text-gray-500 mb-8">
                    Welcome back to PadelGBT!
                </p>

                {/* Profile information */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-8 flex items-center gap-5">

                    <div className="w-20 h-20 rounded-full bg-[#073B3A] text-white flex items-center justify-center text-3xl">
                        {user?.name?.charAt(0)}
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            {user?.name}
                        </h2>

                        <p className="text-gray-500">
                            {user?.email}
                        </p>
                    </div>

                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <p className="text-gray-500 mb-2">Upcoming Games</p>
                        <h2 className="text-3xl font-bold text-[#073B3A]">
                            0
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <p className="text-gray-500 mb-2">Championship Rank</p>
                        <h2 className="text-3xl font-bold text-[#073B3A]">
                            -
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <p className="text-gray-500 mb-2">Games Played</p>
                        <h2 className="text-3xl font-bold text-[#073B3A]">
                            0
                        </h2>
                    </div>

                </div>

                {/* Next game */}
                <div className="bg-white rounded-xl shadow-sm p-6">

                    <h2 className="text-xl font-bold text-gray-800 mb-4">
                        Your Next Game
                    </h2>

                    <p className="text-gray-500">
                        You don't have any upcoming games yet.
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Profile
