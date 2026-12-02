

import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="relative min-h-screen text-white">

            <img
                src="/HomePagePhoto.jpeg"
                alt="PadelGBT Amsterdam community"
                className="absolute w-full h-full object-cover object-[center_55%]"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="relative z-10">

                <nav className="flex justify-between items-center p-8">

                    <Link to="/">
                        <img
                            src="/PadelGBT.png"
                            alt="PadelGBT Amsterdam"
                            className="w-44 h-auto"
                        />
                    </Link>

                    <div className="flex gap-6 items-center">

                        <Link
                            to="/login"
                            className="bg-[#0877B9] hover:bg-[#06649D] px-5 py-2 rounded-lg"
                        >
                            Log in
                        </Link>

                        <Link
                            to="/signup"
                            className="bg-[#0877B9] hover:bg-[#06649D] px-5 py-2 rounded-lg"
                        >
                            Sign up
                        </Link>

                    </div>

                </nav>

                <div className="min-h-[55vh] flex items-start px-8 md:px-20 pt-4 md:pt-8">

                    <div className="max-w-xl">

                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            PadelGBT
                        </h1>

                        <p className="text-lg md:text-xl text-gray-100 max-w-lg">
                            For Amsterdam's gays and queers who paddle
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Home

