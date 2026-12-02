
import { useState } from "react"
import axios from "axios"
import { Link, useNavigate } from "react-router-dom"

const API_URL = import.meta.env.VITE_API_URL

function Signup() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMessage, setErrorMessage] = useState(undefined)

    const navigate = useNavigate()

    const handleName = (e) => setName(e.target.value)
    const handleEmail = (e) => setEmail(e.target.value)
    const handlePassword = (e) => setPassword(e.target.value)

    const handleSignupSubmit = (e) => {
        e.preventDefault()

        const requestBody = { name, email, password }

        axios
            .post(`${API_URL}/auth/signup`, requestBody)
            .then((response) => {
                navigate("/login")
            })
            .catch((error) => {
                const errorDescription = error.response.data.message
                setErrorMessage(errorDescription)
            })
    }

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">

            <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">

                <Link to="/">
                    <img
                        src="/PadelGBT.png"
                        alt="PadelGBT Amsterdam"
                        className="w-40 mx-auto mb-6"
                    />
                </Link>

                <form
                    onSubmit={handleSignupSubmit}
                    className="flex flex-col gap-4"
                >

                    <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                        Create an account
                    </h3>

                    <label className="text-gray-600 font-bold">
                        Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={name}
                        onChange={handleName}
                        className="border rounded-lg p-3 w-full"
                        required
                    />

                    <label className="text-gray-600 font-bold">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={handleEmail}
                        className="border rounded-lg p-3 w-full"
                        required
                    />

                    <label className="text-gray-600 font-bold">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={handlePassword}
                        className="border rounded-lg p-3 w-full"
                        required
                    />

                    <button
                        type="submit"
                        className="bg-[#0877B9] hover:bg-[#06649D] text-white font-bold py-3 px-4 rounded-lg mt-4"
                    >
                        Sign Up
                    </button>

                </form>

                {errorMessage && (
                    <p className="text-red-500 mt-4">
                        {errorMessage}
                    </p>
                )}

                <p className="mt-8 mb-2 text-gray-600">
                    Already have an account?
                </p>

                <Link to="/login" className="text-[#0877B9] font-semibold">
                    Log In
                </Link>

            </div>

        </div>
    )
}

export default Signup
