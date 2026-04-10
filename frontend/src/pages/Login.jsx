import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getDeviceId } from '../utils/deviceId';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      const deviceId = getDeviceId();
      await login(email, password, deviceId);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login gagal. Periksa email dan password Anda.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800 font-sans">
      {/* Background pattern - grid halus (tanpa error SVG) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h60v60H0z%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M30%200v60M0%2030h60%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.05)%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E')] opacity-20"></div>

      {/* Background animated orbs - tema retail (biru kehijauan) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Konten utama: dua kolom fullscreen tanpa card */}
      <div className="relative z-10 flex flex-col md:flex-row h-full w-full">
        {/* Sisi Kiri - Branding & Info Retail */}
        <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start p-8 md:p-16 bg-black/20 backdrop-blur-sm text-white animate-slide-in-left">
          <div className="max-w-md mx-auto md:mx-0">
            {/* Logo / Icon Retail */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <i className="mdi mdi-storefront-outline text-white text-2xl"></i>
              </div>
              <span className="text-2xl font-bold tracking-tight">RetailPro</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Kelola <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">Bisnis Retail</span> Anda Lebih Efisien
            </h1>
            <p className="text-white/80 text-lg mb-8">
              Platform manajemen inventaris, penjualan, dan analitik real-time untuk toko modern.
            </p>

            {/* Statistik singkat (simulasi data retail) */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300">
                <i className="mdi mdi-chart-line text-3xl text-blue-300 mb-2 block"></i>
                <p className="text-2xl font-bold">+45%</p>
                <p className="text-sm text-white/70">Efisiensi Operasional</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300">
                <i className="mdi mdi-package-variant text-3xl text-cyan-300 mb-2 block"></i>
                <p className="text-2xl font-bold">10K+</p>
                <p className="text-sm text-white/70">Produk Terkelola</p>
              </div>
            </div>

            {/* Testimonial mini */}
            <div className="flex items-center gap-3 text-white/80 border-t border-white/20 pt-6">
              <i className="mdi mdi-account-check text-2xl text-blue-300"></i>
              <span className="text-sm">Dipercaya oleh 500+ toko di Indonesia</span>
            </div>
          </div>
        </div>

        {/* Sisi Kanan - Form Login */}
        <div className="md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white/95 backdrop-blur-sm animate-slide-in-right">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">Masuk ke Akun</h2>
            <p className="text-gray-500 text-center mb-8">Akses dashboard retail Anda</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <i className="mdi mdi-email-outline text-gray-400 text-xl group-focus-within:text-blue-500 transition-colors"></i>
                </div>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="Email perusahaan"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400 transition-all duration-300"
                />
              </div>

              {/* Password Field */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <i className="mdi mdi-lock-outline text-gray-400 text-xl group-focus-within:text-blue-500 transition-colors"></i>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Kata sandi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400 transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center focus:outline-none"
                >
                  <i className={`mdi ${showPassword ? 'mdi-eye-off' : 'mdi-eye'} text-gray-400 text-xl hover:text-blue-500 transition`}></i>
                </button>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-3 flex items-start gap-2 text-sm text-red-700 animate-shake">
                  <i className="mdi mdi-alert-circle-outline text-red-500 text-xl"></i>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 active:scale-[0.98] text-white font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-blue-500/30 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <i className="mdi mdi-loading mdi-spin text-xl"></i>
                    <span>Memproses...</span>
                  </>
                ) : (
                  <>
                    <i className="mdi mdi-login-variant text-xl"></i>
                    <span>Masuk ke Dashboard</span>
                  </>
                )}
              </button>

              {/* Forgot Password & Register */}
              <div className="flex justify-between items-center text-sm">
                <Link to="/forgot-password" className="text-blue-600 hover:text-blue-700 hover:underline transition">
                  Lupa kata sandi?
                </Link>
                <Link to="/register" className="text-blue-600 hover:text-blue-700 hover:underline transition">
                  Buat akun baru
                </Link>
              </div>
            </form>

            <div className="mt-8 text-center text-xs text-gray-400">
              Dengan masuk, Anda menyetujui <a href="#" className="text-blue-500 hover:underline">Ketentuan Layanan</a> dan{' '}
              <a href="#" className="text-blue-500 hover:underline">Kebijakan Privasi</a>.
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(40px, -50px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
        .animate-slide-in-left { animation: slideInLeft 0.7s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 0.7s ease-out forwards; }
        .animate-blob { animation: blob 12s infinite; }
        .animate-shake { animation: shake 0.3s ease-in-out 0s 2; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
}