
import { useState, useEffect } from "react"
import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL

function Admin() {
    const [sessions, setSessions] = useState([])
    const [clubs, setClubs] = useState([])
    const [club, setClub] = useState("")
    const [date, setDate] = useState("")
    const [price, setPrice] = useState("")
    const [startTime, setStartTime] = useState("")
    const [endTime, setEndTime] = useState("")
    const [maxPlayers, setMaxPlayers] = useState(4)
    const [errorMessage, setErrorMessage] = useState(undefined)

    const token = localStorage.getItem("authToken")

    useEffect(() => {
        axios
            .get(`${API_URL}/sessions`)
            .then((response) => {
                setSessions(response.data)
            })
            .catch((error) => {
                setErrorMessage("Unable to load sessions.")
            })

        axios
            .get(`${API_URL}/clubs`)
            .then((response) => {
                setClubs(response.data)
            })
            .catch((error) => {
                setErrorMessage("Unable to load clubs.")
            })
    }, [])

    const handleCreateSession = (e) => {
        e.preventDefault()

        const requestBody = {
            club,
            date,
            price: Number(price),
            slots: [
                {
                    startTime,
                    endTime,
                    maxPlayers: Number(maxPlayers),
                    status: "open"
                }
            ]
        }

        axios
            .post(`${API_URL}/sessions`, requestBody, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            .then((response) => {
                setSessions([...sessions, response.data.session])

                setClub("")
                setDate("")
                setPrice("")
                setStartTime("")
                setEndTime("")
                setMaxPlayers(4)

                setErrorMessage(undefined)
            })
            .catch((error) => {
                const errorDescription = error.response.data.message
                setErrorMessage(errorDescription)
            })
    }

    return (
        <div className="min-h-screen bg-gray-50 px-8 py-10">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Admin – Manage Games
                </h1>

                <p className="text-gray-500 mb-8">
                    Create and manage PadelGBT sessions.
                </p>

                {errorMessage && (
                    <p className="text-red-500 mb-6">
                        {errorMessage}
                    </p>
                )}

                {/* Create a game */}

                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">

                    <h2 className="text-xl font-bold text-gray-800 mb-6">
                        Create New Game
                    </h2>

                    <form onSubmit={handleCreateSession} className="space-y-5">

                        <div>
                            <label className="block font-semibold text-gray-700 mb-2">
                                Club
                            </label>

                            <select
                                value={club}
                                onChange={(e) => setClub(e.target.value)}
                                className="w-full border rounded-lg p-3"
                                required
                            >
                                <option value="">Select a club</option>

                                {clubs.map((club) => (
                                    <option key={club._id} value={club._id}>
                                        {club.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block font-semibold text-gray-700 mb-2">
                                Date
                            </label>

                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full border rounded-lg p-3"
                                required
                            />
                        </div>

                        <div>
                            <label className="block font-semibold text-gray-700 mb-2">
                                Price
                            </label>

                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="w-full border rounded-lg p-3"
                                placeholder="Price per player"
                                min="0"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                            <div>
                                <label className="block font-semibold text-gray-700 mb-2">
                                    Start Time
                                </label>

                                <input
                                    type="time"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="w-full border rounded-lg p-3"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block font-semibold text-gray-700 mb-2">
                                    End Time
                                </label>

                                <input
                                    type="time"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    className="w-full border rounded-lg p-3"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block font-semibold text-gray-700 mb-2">
                                    Maximum Players
                                </label>

                                <input
                                    type="number"
                                    value={maxPlayers}
                                    onChange={(e) => setMaxPlayers(e.target.value)}
                                    className="w-full border rounded-lg p-3"
                                    min="1"
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="bg-[#0877B9] hover:bg-[#06649D] text-white px-6 py-3 rounded-lg font-semibold"
                        >
                            Create Game
                        </button>

                    </form>

                </div>

                {/* Existing games */}

                <div className="bg-white rounded-xl shadow-sm p-8">

                    <h2 className="text-xl font-bold text-gray-800 mb-6">
                        Existing Games
                    </h2>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Club</th>
                                    <th className="p-4">Time Slots</th>
                                    <th className="p-4">Price</th>
                                </tr>
                            </thead>

                            <tbody>

                                {sessions.map((session) => (

                                    <tr key={session._id} className="border-b">

                                        <td className="p-4">
                                            {new Date(session.date).toLocaleDateString()}
                                        </td>

                                        <td className="p-4">
                                            {session.club?.name || "Club"}
                                        </td>

                                        <td className="p-4">
                                            {session.slots?.length || 0}
                                        </td>

                                        <td className="p-4">
                                            €{session.price}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                        {sessions.length === 0 && (
                            <p className="text-gray-500 text-center p-6">
                                No games have been created yet.
                            </p>
                        )}

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Admin
