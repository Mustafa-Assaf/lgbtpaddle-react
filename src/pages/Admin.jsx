
import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function Admin() {
    const [sessions, setSessions] = useState([]);
    const [clubs, setClubs] = useState([]);
    const [players, setPlayers] = useState([]);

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

    // Championship management state

    const [selectedPlayer, setSelectedPlayer] = useState("");
    const [wins, setWins] = useState("0");
    const [losses, setLosses] = useState("0");

    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const token = localStorage.getItem("authToken");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    // Load sessions, clubs and championship players

    useEffect(() => {
        axios
            .get(`${API_URL}/sessions`)
            .then((response) => {
                setSessions(response.data);
            })
            .catch(() => {
                setErrorMessage("Unable to load sessions.");
            });

        axios
            .get(`${API_URL}/clubs`)
            .then((response) => {
                setClubs(response.data);
            })
            .catch(() => {
                setErrorMessage("Unable to load clubs.");
            });

        axios
            .get(`${API_URL}/leaderboard`)
            .then((response) => {
                setPlayers(response.data);
            })
            .catch(() => {
                setErrorMessage("Unable to load players.");
            });
    }, []);

    // Create and manage time slots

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

    // Create a session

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
            setErrorMessage(
                "Please check the time slots. End time must be after start time."
            );
            setSuccessMessage("");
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
                headers: headers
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
            })
            .catch((error) => {
                const errorDescription =
                    error.response?.data?.message ||
                    "Unable to create game.";

                setErrorMessage(errorDescription);
                setSuccessMessage("");
            });
    };

    // Delete a session

    const handleDeleteSession = (sessionId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this game? This action cannot be undone."
        );

        if (!confirmed) {
            return;
        }

        axios
            .delete(`${API_URL}/sessions/${sessionId}`, {
                headers: headers
            })
            .then(() => {
                setSessions((previousSessions) =>
                    previousSessions.filter((session) => {
                        return session._id !== sessionId;
                    })
                );

                setSuccessMessage("Game deleted successfully!");
                setErrorMessage("");
            })
            .catch((error) => {
                const errorDescription =
                    error.response?.data?.message ||
                    "Unable to delete game.";

                setErrorMessage(errorDescription);
                setSuccessMessage("");
            });
    };

    // Select a player and load their current statistics

    const handleSelectPlayer = (userId) => {
        setSelectedPlayer(userId);

        const player = players.find((item) => {
            return item.user._id === userId;
        });

        if (player) {
            setWins(String(player.totalWins));
            setLosses(String(player.totalLosses));
        } else {
            setWins("0");
            setLosses("0");
        }

        setErrorMessage("");
        setSuccessMessage("");
    };

    // Calculate games played and win percentage

    const totalGames = Number(wins || 0) + Number(losses || 0);

    const winPercentage = totalGames > 0
        ? (Number(wins || 0) / totalGames) * 100
        : 0;

    // Save a player's championship statistics

    const handleUpdateStanding = (e) => {
        e.preventDefault();

        if (!selectedPlayer) {
            setErrorMessage("Please select a player.");
            return;
        }

        const winsNumber = Number(wins);
        const lossesNumber = Number(losses);

        if (
            !Number.isInteger(winsNumber) ||
            !Number.isInteger(lossesNumber) ||
            winsNumber < 0 ||
            lossesNumber < 0
        ) {
            setErrorMessage(
                "Wins and losses must be whole numbers greater than or equal to zero."
            );
            return;
        }

        const requestBody = {
            wins: winsNumber,
            losses: lossesNumber
        };

        axios
            .put(
                `${API_URL}/leaderboard/${selectedPlayer}`,
                requestBody,
                {
                    headers: headers
                }
            )
            .then((response) => {
                // Update the player statistics in the admin page

                setPlayers((previousPlayers) =>
                    previousPlayers.map((player) => {
                        if (player.user._id === selectedPlayer) {
                            return {
                                ...player,
                                totalWins: response.data.standing.totalWins,
                                totalLosses: response.data.standing.totalLosses,
                                totalGames: response.data.standing.totalGames,
                                winPercentage: response.data.standing.winPercentage
                            };
                        }

                        return player;
                    })
                );

                setSuccessMessage(
                    "Championship standing updated successfully!"
                );

                setErrorMessage("");
            })
            .catch((error) => {
                const errorDescription =
                    error.response?.data?.message ||
                    "Unable to update championship standing.";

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
                    Create and manage PadelGBT sessions and championship standings.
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

                    <form
                        onSubmit={handleCreateSession}
                        className="space-y-5"
                    >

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
                                    <option
                                        key={club._id}
                                        value={club._id}
                                    >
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
                                                    onClick={() =>
                                                        handleRemoveSlot(index)
                                                    }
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
                                                        handleSlotChange(
                                                            index,
                                                            "startTime",
                                                            e.target.value
                                                        )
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
                                                        handleSlotChange(
                                                            index,
                                                            "endTime",
                                                            e.target.value
                                                        )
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
                                                        handleSlotChange(
                                                            index,
                                                            "maxPlayers",
                                                            e.target.value
                                                        )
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

                {/* Individual championship management */}

                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">

                    <h2 className="text-xl font-bold text-gray-800 mb-2">
                        Championship Management
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Select an individual player and update their total wins and losses.
                    </p>

                    <form
                        onSubmit={handleUpdateStanding}
                        className="space-y-5"
                    >

                        {/* Select player */}

                        <div>
                            <label className="block font-semibold text-gray-700 mb-2">
                                Player
                            </label>

                            <select
                                value={selectedPlayer}
                                onChange={(e) =>
                                    handleSelectPlayer(e.target.value)
                                }
                                className="w-full border rounded-lg p-3"
                                required
                            >
                                <option value="">Select a player</option>

                                {players.map((player) => (
                                    <option
                                        key={player.user._id}
                                        value={player.user._id}
                                    >
                                        {player.user.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Wins and losses */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block font-semibold text-gray-700 mb-2">
                                    Wins
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={wins}
                                    onChange={(e) => setWins(e.target.value)}
                                    className="w-full border rounded-lg p-3"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block font-semibold text-gray-700 mb-2">
                                    Losses
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={losses}
                                    onChange={(e) => setLosses(e.target.value)}
                                    className="w-full border rounded-lg p-3"
                                    required
                                />
                            </div>

                        </div>

                        {/* Automatically calculated statistics */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div className="bg-gray-50 rounded-lg p-5">
                                <p className="text-gray-500 mb-2">
                                    Games Played
                                </p>

                                <p className="text-3xl font-bold text-gray-800">
                                    {totalGames}
                                </p>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-5">
                                <p className="text-gray-500 mb-2">
                                    Win Percentage
                                </p>

                                <p className="text-3xl font-bold text-green-600">
                                    {winPercentage.toFixed(1)}%
                                </p>
                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={!selectedPlayer}
                            className="bg-[#0877B9] hover:bg-[#06649D] disabled:bg-gray-300 text-white px-6 py-3 rounded-lg font-semibold"
                        >
                            Save Player Statistics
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

                                    <tr
                                        key={session._id}
                                        className="border-b"
                                    >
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
                                                onClick={() =>
                                                    handleDeleteSession(session._id)
                                                }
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
