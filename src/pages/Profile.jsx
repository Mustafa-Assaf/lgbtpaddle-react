
import { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

function Profile() {
    const { user } = useContext(AuthContext);

    const [upcomingBookings, setUpcomingBookings] = useState([]);
    const [championshipStats, setChampionshipStats] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    // Load profile information

    useEffect(() => {
        if (!user?._id) {
            return;
        }

        const token = localStorage.getItem("authToken");

        setIsLoading(true);

        Promise.all([
            axios.get(`${API_URL}/bookings`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }),
            axios.get(`${API_URL}/sessions`),
            axios.get(`${API_URL}/leaderboard`)
        ])
            .then((responses) => {
                const bookings = responses[0].data;
                const sessions = responses[1].data;
                const leaderboard = responses[2].data;

                // Find the logged-in user's championship statistics

                const playerStats = leaderboard.find((player) => {
                    return player.user?._id === user._id;
                });

                setChampionshipStats(playerStats || null);

                // Find upcoming bookings

                const today = new Date();
                today.setHours(0, 0, 0, 0);

                const playerBookings = [];

                bookings.forEach((booking) => {
                    const session = sessions.find((session) => {
                        return session._id === booking.session;
                    });

                    if (!session || new Date(session.date) < today) {
                        return;
                    }

                    const slot = session.slots.find((slot) => {
                        return slot._id === booking.slotId;
                    });

                    if (!slot) {
                        return;
                    }

                    if (
                        slot.status === "cancelled" ||
                        slot.status === "completed"
                    ) {
                        return;
                    }

                    playerBookings.push({
                        ...booking,
                        session,
                        slot
                    });
                });

                // Sort bookings by date and start time

                playerBookings.sort((a, b) => {
                    const dateDifference =
                        new Date(a.session.date) - new Date(b.session.date);

                    if (dateDifference !== 0) {
                        return dateDifference;
                    }

                    return a.slot.startTime.localeCompare(b.slot.startTime);
                });

                setUpcomingBookings(playerBookings);
                setErrorMessage("");
                setIsLoading(false);
            })
            .catch((error) => {
                console.log("Error loading profile:", error);

                setErrorMessage(
                    "Unable to load your profile information."
                );

                setIsLoading(false);
            });

    }, [user]);

    // Cancel a reservation

    const handleCancelBooking = (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this reservation?"
        );

        if (!confirmed) {
            return;
        }

        const token = localStorage.getItem("authToken");

        axios
            .delete(`${API_URL}/bookings/${bookingId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            .then(() => {
                // Remove the cancelled booking from the page

                setUpcomingBookings((previousBookings) =>
                    previousBookings.filter((booking) => {
                        return booking._id !== bookingId;
                    })
                );

                setErrorMessage("");
            })
            .catch((error) => {
                setErrorMessage(
                    error.response?.data?.message ||
                    "Unable to cancel reservation."
                );
            });
    };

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

                    <div className="w-20 h-20 rounded-full bg-[#073B3A] text-white flex items-center justify-center text-3xl font-bold">
                        {user?.name?.charAt(0).toUpperCase()}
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
                        <p className="text-gray-500 mb-2">
                            Upcoming Games
                        </p>

                        <h2 className="text-3xl font-bold text-[#073B3A]">
                            {isLoading ? "..." : upcomingBookings.length}
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <p className="text-gray-500 mb-2">
                            Championship Rank
                        </p>

                        <h2 className="text-3xl font-bold text-[#073B3A]">
                            {isLoading
                                ? "..."
                                : championshipStats
                                    ? `#${championshipStats.rank}`
                                    : "-"}
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <p className="text-gray-500 mb-2">
                            Games Played
                        </p>

                        <h2 className="text-3xl font-bold text-[#073B3A]">
                            {isLoading
                                ? "..."
                                : championshipStats?.totalGames ?? 0}
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            {championshipStats?.totalWins ?? 0} wins
                        </p>
                    </div>

                </div>

                {errorMessage && (
                    <p className="text-red-500 mb-6">
                        {errorMessage}
                    </p>
                )}

                {/* Upcoming Games */}

                <div className="bg-white rounded-xl shadow-sm p-6 mb-8">

                    <h2 className="text-xl font-bold text-gray-800 mb-4">
                        Your Upcoming Games
                    </h2>

                    {isLoading && (
                        <p className="text-gray-500">
                            Loading your bookings...
                        </p>
                    )}

                    {!isLoading && upcomingBookings.length === 0 && (
                        <p className="text-gray-500">
                            You haven't booked any upcoming games yet.
                        </p>
                    )}

                    <div className="space-y-4">

                        {upcomingBookings.map((booking) => (

                            <div
                                key={booking._id}
                                className="border border-gray-200 rounded-lg p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                            >

                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                                        {booking.session.club?.name || "Padel Session"}
                                    </h3>

                                    <p className="text-gray-500 text-sm mb-2">
                                        {booking.session.club?.address ||
                                            booking.session.club?.location ||
                                            "Location unavailable"}
                                    </p>

                                    <p className="text-gray-700 font-medium">
                                        {new Date(
                                            booking.session.date
                                        ).toLocaleDateString(
                                            "en-GB",
                                            {
                                                weekday: "short",
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric"
                                            }
                                        )}
                                    </p>

                                    <p className="text-[#0877B9] font-semibold mt-1">
                                        {booking.slot.startTime} – {booking.slot.endTime}
                                    </p>

                                    <p className="text-gray-500 text-sm mt-1">
                                        €{booking.session.price} per player
                                    </p>
                                </div>

                                {/* Booking actions */}

                                <div className="flex flex-col sm:flex-row gap-3">

                                    <Link
                                        to={`/sessions/${booking.session._id}`}
                                        className="bg-[#0877B9] hover:bg-[#06649D] text-white px-5 py-2 rounded-lg font-medium text-center transition-colors"
                                    >
                                        View Game
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleCancelBooking(booking._id)
                                        }
                                        className="bg-red-100 hover:bg-red-200 text-red-700 px-5 py-2 rounded-lg font-medium transition-colors"
                                    >
                                        Cancel Reservation
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

                {/* Your Next Game */}

                {!isLoading && upcomingBookings.length > 0 && (
                    <div className="bg-white rounded-xl shadow-sm p-6">

                        <h2 className="text-xl font-bold text-gray-800 mb-4">
                            Your Next Game
                        </h2>

                        <p className="text-gray-800 font-semibold">
                            {upcomingBookings[0].session.club?.name || "Padel Session"}
                        </p>

                        <p className="text-gray-500 mt-1">
                            {new Date(
                                upcomingBookings[0].session.date
                            ).toLocaleDateString(
                                "en-GB",
                                {
                                    weekday: "long",
                                    day: "numeric",
                                    month: "long"
                                }
                            )}
                        </p>

                        <p className="text-[#0877B9] font-semibold mt-2">
                            {upcomingBookings[0].slot.startTime} – {upcomingBookings[0].slot.endTime}
                        </p>

                    </div>
                )}

            </div>

        </div>
    );
}

export default Profile;

