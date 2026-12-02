
import { useState, useEffect } from "react"
import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL

function Championship() {
    const [leaderboard, setLeaderboard] = useState([])
    const [errorMessage, setErrorMessage] = useState(undefined)

    useEffect(() => {
        axios
            .get(`${API_URL}/leaderboard`)
            .then((response) => {
                setLeaderboard(response.data)
            })
            .catch((error) => {
                const errorDescription = error.response.data.message
                setErrorMessage(errorDescription)
            })
    }, [])

    return (
        <div className="min-h-screen bg-gray-50 px-8 py-10">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Championship
                </h1>

                <p className="text-gray-500 mb-8">
                    Track your progress and see how you rank against other players.
                </p>

                {errorMessage && (
                    <p className="text-red-500 mb-6">
                        {errorMessage}
                    </p>
                )}

                <div className="bg-white rounded-xl shadow-sm overflow-hidden">

                    <table className="w-full text-left">

                        <thead className="bg-[#0877B9] text-white">
                            <tr>
                                <th className="p-4">Rank</th>
                                <th className="p-4">Player</th>
                                <th className="p-4">Played</th>
                                <th className="p-4">Wins</th>
                                <th className="p-4">Losses</th>
                                <th className="p-4">Win %</th>
                            </tr>
                        </thead>

                        <tbody>

                            {leaderboard.map((player, index) => (

                                <tr
                                    key={player.user?._id || index}
                                    className="border-b hover:bg-blue-50"
                                >

                                    <td className="p-4 font-bold">
                                        #{index + 1}
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {player.user?.name || "Player"}
                                    </td>

                                    <td className="p-4">
                                        {player.totalGames}
                                    </td>

                                    <td className="p-4 text-green-600 font-semibold">
                                        {player.totalWins}
                                    </td>

                                    <td className="p-4 text-red-500">
                                        {player.totalLosses}
                                    </td>

                                    <td className="p-4">
                                        {player.winPercentage?.toFixed(1) || 0}%
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {leaderboard.length === 0 && !errorMessage && (
                        <p className="text-center text-gray-500 p-8">
                            No championship results available yet.
                        </p>
                    )}

                </div>

            </div>

        </div>
    )
}

export default Championship
