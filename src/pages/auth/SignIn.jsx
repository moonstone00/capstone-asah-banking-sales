import { useState } from "react";
import { User, Lock, Eye, EyeOff } from "lucide-react";

function SignIn() {
    const [username, setusername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (username.length < 3 || password.length < 6) {
            setError("username minimal 3 karakter dan password minimal 6 karakter.");
            return;
        }

        console.log("Username", username);
        console.log("Password:", password);
        alert("Login berhasil! Selamat datang, Admin Sales: " + username);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <section className="bg-white shadow-2xl rounded-xl w-full max-w-5xl flex flex-col lg:flex-row overflow-hidden">

                {/* Kiri — Gambar */}
                <div className="w-full lg:w-3/5 h-full hidden lg:block">
                    <img
                        src="/img/LoginPage.png"
                        className="h-full w-full object-cover rounded-l-xl"
                    />
                </div>

                {/* Kanan — Form */}
                <div className="w-full lg:w-2/5 p-10 md:p-12 flex flex-col justify-center">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-extrabold text-[#789BE5] mb-2">
                            Login Admin
                        </h1>
                        <p className="text-[#64748B]">
                            Sign in to access your dashboard.
                        </p>
                    </div>

                    <form className="mx-auto w-full max-w-sm space-y-6" onSubmit={handleSubmit}>

                        {/* username */}
                        <div className="space-y-2">
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                                Username
                            </label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    id="username"
                                    value={username}
                                    onChange={(e) => setusername(e.target.value)}
                                    placeholder="Enter your username"
                                    className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-2xl focus:ring-indigo-500 focus:border-indigo-500 transition text-gray-900 placeholder:text-sm"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full px-4 py-3 pl-12 pr-12 border border-gray-300 rounded-2xl focus:ring-indigo-500 focus:border-indigo-500 transition text-gray-900 placeholder:text-sm"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition"
                                >
                                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <p className="text-red-500 text-sm text-center font-medium">
                                {error}
                            </p>
                        )}

                        {/* Remember Me + Forgot Password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-[#64748B]">
                                <input type="checkbox" className="w-4 h-4" />
                                Remember me
                            </label>

                            <a href="#" className="text-[#64748B] hover:underline">
                                Forgot password?
                            </a>
                        </div>

                        {/* Tombol Sign In */}
                        <button
                            type="submit"
                            className="w-full py-3 bg-[#12a6f0] text-white font-semibold rounded-3xl shadow-md hover:bg-gray-800 transition"
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default SignIn;