
import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function Admin() {
    const [sessions, setSessions] = useState([]);
    const [clubs, setClubs] = useState([]);
    const [club, setClub] = useState("");
    const [date, setDate] = useState("");
    const [price, setPrice] = useState("");
    const [slots, setSlots] = useState([
        {
            startTime: "",
            endTime: "",
            maxPlayers: 4
        }
    ]);

    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const token = localStorage.getItem("authToken");

    useEffect(() => {
        axios
            .get(`${API_URL}/sessions`)
            .then((response) => {
                setSessions(response.data);
            })
            .catch((error) => {
                setErrorMessage("Unable to load sessions.");
            });

        axios
            .get(`${API_URL}/clubs`)
            .then((response) => {
                setClubs(response.data);
            })
            .catch((error) => {
                setErrorMessage("Unable to load clubs.");
            });
    }, []);

    const handleSlotChange = (index, field, value) => {
        const updatedSlots = [...slots];

        updatedSlots[index][field] = value;

        setSlots(updatedSlots);
    };

    const handleAddSlot = () => {
        setSlots([
            ...slots,
            {
                startTime: "",
                endTime: "",
                maxPlayers: 4
            }
        ]);
    };

    const handleRemoveSlot = (index) => {
        const updatedSlots = slots.filter((slot, slotIndex) => {
            return slotIndex !== index;
        });

        setSlots(updatedSlots);
    };

    const handleCreateSession = (e) => {
        e.preventDefault();

        const invalidSlot = slots.some((slot) => {
            return (
                !slot.startTime ||
                !slot.endTime ||
                slot.endTime <= slot.startTime ||
                Number(slot.maxPlayers) < 1
            );
        });

        if (invalidSlot) {
            setErrorMessage("Please check the time slots. End time must be after start time.");
            return;
        }

        const requestBody = {
            club,
            date,
            price: Number(price),
            slots: slots.map((slot) => ({
                startTime: slot.startTime,
                endTime: slot.endTime,
                maxPlayers: Number(slot.maxPlayers),
                status: "open"
            }))
        };

        axios
            .post(`${API_URL}/sessions`, requestBody, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            .then((response) => {
                setSessions((previousSessions) => [
                    ...previousSessions,
                    response.data.session
                ]);

                setClub("");
                setDate("");
                setPrice("");
                setSlots([
                    {
                        startTime: "",
                        endTime: "",
                        maxPlayers: 4
                    }
                ]);

                setErrorMessage("");
                setSuccessMessage("Game created successfully!");

                setTimeout(() => {
                    setSuccessMessage("");
                }, 3000);
            })
            .catch((error) => {
                const errorDescription =
                    error.response?.data?.message || "Unable to create game.";

                setErrorMessage(errorDescription);
                setSuccessMessage("");
            });
    };

    const handleDeleteSession = (sessionId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this game? This action cannot be undone."
        );

        if (!confirmed) {
            return;
        }

        axios
            .delete(`${API_URL}/sessions/${sessionId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            .then(() => {
                setSessions((previousSessions) =>
                    previousSessions.filter((session) => {
                        return session._id !== sessionId;
                    })
                );

                setSuccessMessage("Game deleted successfully!");
                setErrorMessage("");

                setTimeout(() => {
                    setSuccessMessage("");
                }, 3000);
            })
            .catch((error) => {
                const errorDescription =
                    error.response?.data?.message || "Unable to delete game.";

                setErrorMessage(errorDescription);
                setSuccessMessage("");
            });
    };

    return (
        <div className="min-h-screen bg-gray-50 px-8 py-10">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Admin – Manage Games
                </h1>

                <p className="text-gray-500 mb-8">
                    Create and manage PadelGBT sessions.
                </p>

                {successMessage && (
                    <div className="bg-green-100 border border-green-300 text-green-800 px-5 py-4 rounded-lg mb-6">
                        {successMessage}
                    </div>
                )}

                {errorMessage && (
                    <div className="bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-lg mb-6">
                        {errorMessage}
                    </div>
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

                        {/* Time slots */}

                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-gray-800">
                                    Game Time Slots
                                </h3>

                                <button
                                    type="button"
                                    onClick={handleAddSlot}
                                    className="text-[#0877B9] hover:text-[#06649D] font-semibold"
                                >
                                    + Add another slot
                                </button>
                            </div>

                            <div className="space-y-4">

                                {slots.map((slot, index) => (
                                    <div
                                        key={index}
                                        className="border rounded-lg p-4"
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <h4 className="font-semibold text-gray-700">
                                                Time Slot {index + 1}
                                            </h4>

                                            {slots.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveSlot(index)}
                                                    className="text-red-500 hover:text-red-700 font-medium"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                                            <div>
                                                <label className="block font-semibold text-gray-700 mb-2">
                                                    Start Time
                                                </label>

                                                <input
                                                    type="time"
                                                    value={slot.startTime}
                                                    onChange={(e) =>
                                                        handleSlotChange(index, "startTime", e.target.value)
                                                    }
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
                                                    value={slot.endTime}
                                                    onChange={(e) =>
                                                        handleSlotChange(index, "endTime", e.target.value)
                                                    }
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
                                                    value={slot.maxPlayers}
                                                    onChange={(e) =>
                                                        handleSlotChange(index, "maxPlayers", e.target.value)
                                                    }
                                                    className="w-full border rounded-lg p-3"
                                                    min="1"
                                                    required
                                                />
                                            </div>

                                        </div>
                                    </div>
                                ))}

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
                                    <th className="p-4">Actions</th>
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

                                        <td className="p-4">
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteSession(session._id)}
                                                className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-medium"
                                            >
                                                Delete
                                            </button>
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
    );
}

export default Admin;
