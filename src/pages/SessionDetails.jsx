
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

function SessionDetails() {
    const { sessionId } = useParams();
    const { user } = useContext(AuthContext);

    const [session, setSession] = useState(null);
    const [comments, setComments] = useState([]);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [slotAvailability, setSlotAvailability] = useState([]);
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const token = localStorage.getItem("authToken");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    // Get session information

    const refreshSession = () => {
        axios
            .get(`${API_URL}/sessions/${sessionId}`)
            .then((response) => {
                setSession(response.data);
            })
            .catch((error) => {
                setErrorMessage(
                    error.response?.data?.message || "Unable to load session"
                );
            });
    };

    // Get the logged-in user's bookings

    const getBookings = () => {
        axios
            .get(`${API_URL}/bookings?sessionId=${sessionId}`, {
                headers: headers
            })
            .then((response) => {
                const slotIds = response.data.map(
                    (booking) => booking.slotId
                );

                setBookedSlots(slotIds);
            })
            .catch((error) => {
                setErrorMessage(
                    error.response?.data?.message || "Unable to load bookings"
                );
            });
    };

    // Get availability for all time slots

    const getAvailability = () => {
        axios
            .get(`${API_URL}/bookings/availability/${sessionId}`)
            .then((response) => {
                setSlotAvailability(response.data);
            })
            .catch((error) => {
                console.log("Unable to load slot availability:", error);
            });
    };

    // Load session, bookings, availability and comments

    useEffect(() => {
        refreshSession();
        getBookings();
        getAvailability();

        axios
            .get(`${API_URL}/comments/${sessionId}`)
            .then((response) => {
                setComments(response.data);
            })
            .catch((error) => {
                setErrorMessage(
                    error.response?.data?.message || "Unable to load comments"
                );
            });
    }, [sessionId]);

    // Book a time slot

    const handleBooking = (slotId) => {
        const requestBody = {
            sessionId: sessionId,
            slotId: slotId
        };

        axios
            .post(`${API_URL}/bookings`, requestBody, {
                headers: headers
            })
            .then(() => {
                alert("Your booking was successful!");

                setErrorMessage("");

                getBookings();
                refreshSession();
                getAvailability();
            })
            .catch((error) => {
                setErrorMessage(
                    error.response?.data?.message ||
                    "Unable to make booking"
                );
            });
    };

    // Post a comment

    const handleCommentSubmit = (e) => {
        e.preventDefault();

        const requestBody = {
            sessionId: sessionId,
            message: message
        };

        axios
            .post(`${API_URL}/comments`, requestBody, {
                headers: headers
            })
            .then((response) => {
                const newComment = response.data.comment;

                setComments((previousComments) => [
                    ...previousComments,
                    newComment
                ]);

                setMessage("");
                setErrorMessage("");
            })
            .catch((error) => {
                setErrorMessage(
                    error.response?.data?.message ||
                    "Unable to post comment"
                );
            });
    };

    // Delete a comment (admin only)

    const handleDeleteComment = (commentId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this comment?"
        );

        if (!confirmed) {
            return;
        }

        axios
            .delete(`${API_URL}/comments/${commentId}`, {
                headers: headers
            })
            .then(() => {
                setComments((previousComments) =>
                    previousComments.filter((comment) => {
                        return comment._id !== commentId;
                    })
                );

                setErrorMessage("");
            })
            .catch((error) => {
                setErrorMessage(
                    error.response?.data?.message ||
                    "Unable to delete comment"
                );
            });
    };

    // Loading state

    if (!session) {
        return (
            <div className="min-h-screen bg-gray-50 p-8">
                {errorMessage ? (
                    <p className="text-red-500">{errorMessage}</p>
                ) : (
                    <p className="text-gray-500">
                        Loading game details...
                    </p>
                )}
            </div>
        );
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

                {/* Session information */}

                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">

                    <h1 className="text-3xl font-bold text-gray-800 mb-4">
                        {session.club?.name || "Padel Session"}
                    </h1>

                    <p className="text-gray-600 mb-2">
                        Date: {new Date(session.date).toLocaleDateString()}
                    </p>

                    <p className="text-gray-600 mb-2">
                        Location: {session.club?.location || "See club details"}
                    </p>

                    <p className="text-gray-600 mb-2">
                        Address: {session.club?.address || "Not provided"}
                    </p>

                    <p className="text-gray-600">
                        Price: €{session.price}
                    </p>

                </div>

                {/* Available time slots */}

                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Available Time Slots
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {session.slots?.map((slot) => {

                            const availability = slotAvailability.find((item) => {
                                return item.slotId === slot._id;
                            });

                            const spotsLeft =
                                availability?.spotsLeft ?? slot.maxPlayers;

                            const isUnavailable =
                                bookedSlots.includes(slot._id) ||
                                slot.status === "cancelled" ||
                                slot.status === "completed" ||
                                slot.status === "full" ||
                                spotsLeft === 0;

                            return (
                                <div
                                    key={slot._id}
                                    className="border rounded-lg p-5 flex justify-between items-center gap-4"
                                >

                                    <div>
                                        <p className="font-bold text-gray-800">
                                            {slot.startTime} - {slot.endTime}
                                        </p>

                                        <p className="text-gray-500 text-sm mt-1">
                                            {slot.status || "open"}
                                        </p>

                                        {/* Remaining player spaces */}

                                        <div className="flex items-center gap-2 mt-3">

                                            <span className="text-lg">
                                                👥
                                            </span>

                                            <span
                                                className={`text-sm font-semibold ${
                                                    spotsLeft === 0
                                                        ? "text-red-500"
                                                        : spotsLeft === 1
                                                            ? "text-orange-500"
                                                            : "text-green-600"
                                                }`}
                                            >
                                                {spotsLeft === 0
                                                    ? "Fully booked"
                                                    : `${spotsLeft} ${
                                                        spotsLeft === 1
                                                            ? "spot"
                                                            : "spots"
                                                    } left`}
                                            </span>

                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleBooking(slot._id)}
                                        disabled={isUnavailable}
                                        className="bg-[#0877B9] hover:bg-[#06649D] text-white px-4 py-2 rounded-lg disabled:bg-gray-300"
                                    >
                                        {bookedSlots.includes(slot._id)
                                            ? "Booked"
                                            : isUnavailable
                                                ? "Full"
                                                : "Book"}
                                    </button>

                                </div>
                            );
                        })}

                    </div>

                </div>

                {/* Comments */}

                <div className="bg-white rounded-xl shadow-sm p-8">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Comments
                    </h2>

                    <div className="space-y-5 mb-8">

                        {comments.map((comment) => (

                            <div
                                key={comment._id}
                                className="border-b border-gray-200 pb-5"
                            >

                                <div className="flex items-start gap-3">

                                    {/* Player initial badge */}

                                    <div className="w-11 h-11 min-w-11 rounded-full bg-[#073B3A] text-white flex items-center justify-center font-bold text-lg">
                                        {comment.user?.name?.charAt(0).toUpperCase() || "P"}
                                    </div>

                                    {/* Player name and comment */}

                                    <div className="flex-1">

                                        <div className="flex justify-between items-center gap-3">

                                            <p className="font-bold text-gray-800">
                                                {comment.user?.name || "Player"}
                                            </p>

                                            {/* Admin delete button */}

                                            {user?.role === "admin" && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDeleteComment(comment._id)
                                                    }
                                                    className="text-red-500 hover:text-red-700 text-sm font-medium"
                                                >
                                                    Delete
                                                </button>
                                            )}

                                        </div>

                                        <p className="text-gray-600 whitespace-pre-wrap mt-1">
                                            {comment.message}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))}

                        {comments.length === 0 && (
                            <p className="text-gray-500">
                                No comments yet. Start the conversation!
                            </p>
                        )}

                    </div>

                    {/* Add a comment */}

                    <form onSubmit={handleCommentSubmit}>

                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    e.currentTarget.form.requestSubmit();
                                }
                            }}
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
    );
}

export default SessionDetails;
