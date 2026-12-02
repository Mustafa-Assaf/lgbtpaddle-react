
import { useState, useEffect, useContext } from "react"
import axios from "axios"
import { useParams, Link } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

const API_URL = import.meta.env.VITE_API_URL

function SessionDetails() {
    const { sessionId } = useParams()
    const { user } = useContext(AuthContext)

    const [session, setSession] = useState(null)
    const [comments, setComments] = useState([])
    const [message, setMessage] = useState("")
    const [errorMessage, setErrorMessage] = useState(undefined)

    useEffect(() => {
        axios
            .get(`${API_URL}/sessions/${sessionId}`)
            .then((response) => {
                setSession(response.data)
            })
            .catch((error) => {
                setErrorMessage(error.response.data.message)
            })

        axios
            .get(`${API_URL}/comments/${sessionId}`)
            .then((response) => {
                setComments(response.data)
            })
            .catch((error) => {
                setErrorMessage(error.response.data.message)
            })
    }, [sessionId])

    const handleBooking = (slotId) => {
        const requestBody = {
            sessionId: sessionId,
            slotId: slotId
        }

        axios
            .post(`${API_URL}/bookings`, requestBody)
            .then((response) => {
                alert("Your booking was successful!")
            })
            .catch((error) => {
                const errorDescription = error.response.data.message
                setErrorMessage(errorDescription)
            })
    }

    const handleCommentSubmit = (e) => {
        e.preventDefault()

        const requestBody = {
            sessionId: sessionId,
            message: message
        }

        axios
            .post(`${API_URL}/comments`, requestBody)
            .then((response) => {
                setComments([...comments, response.data])
                setMessage("")
            })
            .catch((error) => {
                const errorDescription = error.response.data.message
                setErrorMessage(errorDescription)
            })
    }

    if (!session) {
        return <p className="p-8">Loading game details...</p>
    }

    return (
        <div className="min-h-screen bg-gray-50 px-8 py-10">

            <div className="max-w-5xl mx-auto">

                <Link
                    to="/sessions"
                    className="text-[#0877B9] mb-6 inline-block"
                >
                    ← Back to Upcoming Games
                </Link>

                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">

                    <h1 className="text-3xl font-bold text-gray-800 mb-4">
                        {session.club?.name || "Padel Session"}
                    </h1>

                    <p className="text-gray-600 mb-2">
                        Date: {new Date(session.date).toLocaleDateString()}
                    </p>

                    <p className="text-gray-600">
                        Location: {session.club?.location || "See club details"}
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Available Time Slots
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {session.slots?.map((slot) => (

                            <div
                                key={slot._id}
                                className="border rounded-lg p-5 flex justify-between items-center"
                            >

                                <div>
                                    <p className="font-bold text-gray-800">
                                        {slot.startTime} - {slot.endTime}
                                    </p>

                                    <p className="text-gray-500 text-sm">
                                        {slot.status}
                                    </p>
                                </div>

                                <button
                                    onClick={() => handleBooking(slot._id)}
                                    disabled={slot.status !== "open"}
                                    className="bg-[#0877B9] text-white px-4 py-2 rounded-lg disabled:bg-gray-300"
                                >
                                    Book
                                </button>

                            </div>

                        ))}

                    </div>

                </div>

                <div className="bg-white rounded-xl shadow-sm p-8">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Comments
                    </h2>

                    <div className="space-y-4 mb-8">

                        {comments.map((comment) => (

                            <div key={comment._id} className="border-b pb-4">

                                <p className="font-bold text-gray-800">
                                    {comment.user?.name || "Player"}
                                </p>

                                <p className="text-gray-600">
                                    {comment.message}
                                </p>

                            </div>

                        ))}

                        {comments.length === 0 && (
                            <p className="text-gray-500">
                                No comments yet. Start the conversation!
                            </p>
                        )}

                    </div>

                    <form onSubmit={handleCommentSubmit}>

                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Write a comment..."
                            className="w-full border rounded-lg p-3 mb-4"
                            required
                        />

                        <button
                            type="submit"
                            className="bg-[#0877B9] hover:bg-[#06649D] text-white px-6 py-2 rounded-lg"
                        >
                            Post Comment
                        </button>

                    </form>

                </div>

                {errorMessage && (
                    <p className="text-red-500 mt-6">
                        {errorMessage}
                    </p>
                )}

            </div>

        </div>
    )
}

export default SessionDetails
