
import { useState, useEffect } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

const API_URL = import.meta.env.VITE_API_URL

function Sessions() {
    const [sessions, setSessions] = useState([])
    const [errorMessage, setErrorMessage] = useState(undefined)

    useEffect(() => {
        axios
            .get(`${API_URL}/sessions`)
            .then((response) => {
                setSessions(response.data)
            })
            .catch((error) => {
                const errorDescription = error.response.data.message
                setErrorMessage(errorDescription)
            })
    }, [])

    return (
        <div className="min-h-screen bg-gray-50 px-8 py-10">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Upcoming Games
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Find your next game and join the community.
                        </p>
                    </div>

                </div>

                {errorMessage && (
                    <p className="text-red-500 mb-6">
                        {errorMessage}
                    </p>
                )}

                {sessions.length === 0 && !errorMessage && (
                    <p className="text-gray-500">
                        No upcoming games available at the moment.
                    </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {sessions.map((session) => (

                        <div
                            key={session._id}
                            className="bg-white rounded-xl shadow-sm p-6"
                        >

                            <h2 className="text-xl font-bold text-gray-800 mb-3">
                                {session.club?.name || "Padel Session"}
                            </h2>

                            <p className="text-gray-600 mb-2">
                                {new Date(session.date).toLocaleDateString()}
                            </p>

                            <p className="text-gray-600 mb-4">
                                {session.slots?.length || 0} available time slots
                            </p>

                            <Link
                                to={`/sessions/${session._id}`}
                                className="block text-center bg-[#0877B9] hover:bg-[#06649D] text-white py-2 rounded-lg"
                            >
                                View Game
                            </Link>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    )
}

export default Sessions
