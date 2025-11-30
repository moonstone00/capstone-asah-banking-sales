import { Typography, Button } from '@mui/material';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useLogin } from '../../hooks/auth/useLogin';

export function SignIn() {

  const [showPassword, setShowPassword] = useState(false);
  const { formik, isLoading } = useLogin();

  return (
    <section className="m-8 flex gap-4">
      <div className="w-full lg:w-3/5 mt-24">
        <div className="text-center">
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Sign In
          </Typography>
          <Typography>Enter your NIP and password to Sign In.</Typography>
        </div>

        <form className="mt-8 mx-auto w-80 lg:w-1/2 space-y-4"
              onSubmit={formik.handleSubmit}>

          {/* NIP */}
          <div>
            <label className="font-semibold mb-4 text-xs">Your NIP</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                id="nip"
                name="nip"
                onChange={formik.handleChange}
                value={formik.values.nip}
                className="w-full px-4 py-3 pl-12 border rounded-lg"
                placeholder="Nomor Induk Pegawai"
              />
            </div>
            {formik.errors.nip && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.nip}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="font-semibold text-xs">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                onChange={formik.handleChange}
                value={formik.values.password}
                className="w-full px-4 py-3 pl-12 border rounded-lg"
                placeholder="••••••"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>
            {formik.errors.password && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isLoading}
            sx={{
              backgroundColor: "black",
              mt: 3,
              "&:hover": { backgroundColor: "#333" }
            }}
          >
            {isLoading ? "Loading..." : "Sign In"}
          </Button>
        </form>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="w-2/5 hidden lg:block">
        <img src="/img/pattern.png" className="h-full w-full object-cover rounded-3xl" />
      </div>
    </section>
  );
}

export default SignIn;
