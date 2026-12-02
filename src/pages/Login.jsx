
import { useState, useContext } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"
import { AuthContext } from "../context/AuthContext"

const API_URL = import.meta.env.VITE_API_URL

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { storeToken, authenticateUser } = useContext(AuthContext)

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        setErrorMessage("")
        setIsSubmitting(true)

        axios.post(`${API_URL}/auth/login`, {
            email: email,
            password: password
        })
        .then((response) => {
            storeToken(response.data.authToken)
            authenticateUser()
            navigate("/profile")
        })
        .catch((error) => {
            setErrorMessage(
                error.response?.data?.message || "Unable to log in. Please try again."
            )
        })
        .finally(() => {
            setIsSubmitting(false)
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

                <h1 className="text-3xl font-bold text-center mb-2">
                    Welcome back
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Log in to your Paddle Club account
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="mb-5">
                        <label className="block mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-3"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-3"
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    {errorMessage && (
                        <p className="text-red-500 mb-4">
                            {errorMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#0877B9] hover:bg-[#06649D] text-white py-3 rounded-lg"
                    >
                        {isSubmitting ? "Logging in..." : "Log in"}
                    </button>

                </form>

                <p className="text-center text-gray-500 mt-6">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-[#0877B9] font-semibold">
                        Sign up
                    </Link>
                </p>

            </div>

        </div>
    )
}

export default Login
