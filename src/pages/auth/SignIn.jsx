import { Typography, Button } from '@mui/material';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export function SignIn() {
    const [showPassword, setShowPassword] = useState(false)
    return (
        <section className="m-8 flex gap-4">
            <div className="w-full lg:w-3/5 mt-24">
                <div className="text-center">
                    <Typography variant="h4" component="h4" sx={{ fontWeight: 'bold' }}>
                        Sign In
                    </Typography>
                    <Typography variant="paragraph" >Enter your NIP and password to Sign In.</Typography>
                </div>
                <form className="mt-8 mx-auto w-80 lg:w-1/2 space-y-4">
                    <div className="blck">
                        <label
                        htmlFor="NIP"
                        className="font-semibold mb-4 text-xs text-black transition-colors duration-300"
                        >
                        Your NIP
                        </label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                            <input
                                type="text"
                                id="NIP"
                                className="w-full px-4 py-3 pl-12 border border-gray-400 rounded-lg transition-colors text-black"
                                placeholder="Nomor Induk Pegawai"
                            />
                        </div>
                    </div>
                
                    {/* Password Field */}
                    <div className="relative">
                        <label
                        htmlFor="password"
                        className="font-semibold mb-12 text-start text-xs text-black transition-colors duration-300"
                        >
                        Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                className="w-full px-4 py-3 pl-12 border border-gray-400 rounded-lg transition-colors text-black"
                                placeholder="••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 focus:outline-none cursor-pointer"
                            >
                                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                            </button>
                        </div>
                            {/* {errors.password && (
                            <div className="absolute text-red-500 text-sm mt-1  w-full">
                                {errors.password.message}
                            </div>
                            )} */}
                    </div>
                    <Button
                        variant="contained"
                        fullWidth
                        sx={{
                        backgroundColor: "black",
                        color: "white",
                        fontSize: "0.8rem",
                        fontWeight: 600, 
                        textTransform: "none",
                        "&:hover": {
                            backgroundColor: "#333",
                        },
                        marginTop: '30px'
                        }}
                    >
                        Sign In
                    </Button>
                </form>
            </div>
            <div className="w-2/5 h-full hidden lg:block">
                <img
                src="/img/pattern.png"
                className="h-full w-full object-cover rounded-3xl"
                />
            </div>
        </section>
    );
}

export default SignIn;
