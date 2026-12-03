
import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function Championship() {
    const [leaderboard, setLeaderboard] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        axios
            .get(`${API_URL}/leaderboard`)
            .then((response) => {
                setLeaderboard(response.data);
            })
            .catch((error) => {
                const errorDescription =
                    error.response?.data?.message ||
                    "Unable to load championship standings.";

                setErrorMessage(errorDescription);
            });
    }, []);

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

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-[#0877B9] text-white">
                                <tr>
                                    <th className="p-4">Rank</th>
                                    <th className="p-4">Player</th>
                                    <th className="p-4">Played</th>
                                    <th className="p-4">Wins</th>
                                    <th className="p-4">Losses</th>
                                    <th className="p-4">Points</th>
                                    <th className="p-4">Win %</th>
                                </tr>
                            </thead>

                            <tbody>

                                {leaderboard.map((player) => (

                                    <tr
                                        key={player.user?._id}
                                        className="border-b hover:bg-blue-50"
                                    >
                                        <td className="p-4 font-bold">
                                            #{player.rank}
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

                                        <td className="p-4 font-bold text-[#0877B9]">
                                            {player.points}
                                        </td>

                                        <td className="p-4">
                                            {player.winPercentage}%
                                        </td>
                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                    {leaderboard.length === 0 && !errorMessage && (
                        <p className="text-center text-gray-500 p-8">
                            No championship players available yet.
                        </p>
                    )}

                </div>

                <p className="text-gray-500 text-sm mt-4">
                    Players earn 3 points for a win. Rankings update automatically when an admin records a result.
                </p>

            </div>

        </div>
    );
}

export default Championship;
