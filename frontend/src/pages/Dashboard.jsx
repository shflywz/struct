import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import SidebarMenu from '../components/SidebarMenu';

// Helper untuk inisial nama
const getInitials = (name = '') => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [iframeSrc, setIframeSrc] = useState(null);
  const dropdownRef = useRef(null);

  // Tutup dropdown jika klik di luar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle logout
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setIframeSrc(`/search?q=${encodeURIComponent(search)}`);
  };

  // Navigasi via iframe
  const loadIframe = (route) => {
    setIframeSrc(route);
  };

  // Konten default jika tidak ada iframe
  const defaultContent = (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <i className="mdi mdi-hexagon-multiple-outline text-7xl text-teal-500 mx-auto mb-4"></i>
        <h2 className="text-2xl font-semibold text-gray-700">Selamat Datang di StructApp</h2>
        <p className="text-gray-500 mt-2">Pilih menu di sidebar untuk memulai</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex">
      <SidebarMenu isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={loadIframe} />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <nav className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between gap-4">
              {/* Left side: menu button + logo */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-md hover:bg-gray-100 focus:outline-none"
                >
                  <i className="mdi mdi-menu text-2xl text-gray-600"></i>
                </button>
                <div className="text-xl font-bold text-teal-600">StructApp</div>
              </div>

              {/* Search bar - hidden on mobile */}
              <div className="hidden md:flex flex-1 max-w-xl mx-6 justify-center">
                <form onSubmit={handleSearch} className="group relative flex items-center">
                  <div className="flex items-center h-10 bg-gray-100 border border-gray-200 rounded-full overflow-hidden transition-all duration-300 ease-out w-10 group-hover:w-72 focus-within:w-72">
                    <button
                      type="submit"
                      className="relative w-10 h-10 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none flex-shrink-0"
                    >
                      <i className="mdi mdi-magnify absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl"></i>
                    </button>
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Cari data..."
                      className="w-full bg-transparent px-2 text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus:opacity-100 border-0 focus:border-0 outline-none focus:outline-none ring-0 focus:ring-0"
                    />
                  </div>
                </form>
              </div>

              {/* User Dropdown */}
              {user && (
                <div ref={dropdownRef} className="relative hidden sm:flex items-center">
                  <button
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="group flex items-center gap-3 px-1 py-1 rounded-full bg-gray-100 transition focus:outline-none"
                  >
                    <div className="relative w-7 h-7">
                      <div className="w-full h-full rounded-full bg-teal-500 text-white flex items-center justify-center font-semibold overflow-hidden text-sm">
                        {getInitials(user.name)}
                      </div>
                    </div>
                    <i className={`mdi mdi-chevron-down text-gray-500 transition-transform duration-300 ${userMenuOpen ? 'rotate-180' : ''}`}></i>
                  </button>

                  {/* Dropdown menu */}
                  <div
                    className={`absolute right-0 top-full mt-3 w-80 rounded-2xl bg-white shadow-xl border border-gray-100 z-40 overflow-hidden transition-all duration-300 origin-top-right ${
                      userMenuOpen
                        ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                        : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
                    }`}
                  >
                    {/* Header profil */}
                    <div className="px-5 py-4 bg-white">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-teal-500 text-white flex items-center justify-center font-semibold text-lg">
                          {getInitials(user.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                      </div>
                    </div>

                    {/* Menu item */}
                    <div className="py-2">
                      <button
                        onClick={() => {
                          loadIframe('/profile');
                          setUserMenuOpen(false);
                        }}
                        className="flex items-center gap-3 px-5 py-2.5 text-sm hover:bg-gray-100 transition w-full text-left"
                      >
                        <i className="mdi mdi-account-edit text-teal-500 text-xl"></i>
                        <span className="font-semibold text-gray-700">Pengaturan</span>
                      </button>
                    </div>

                    {/* Logout */}
                    <div className="border-t">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-600 hover:bg-red-50 transition"
                      >
                        <i className="mdi mdi-logout text-xl"></i>
                        <span className="font-semibold">Logout</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Main content area: iframe atau konten default */}
        <main className="flex-1 overflow-y-auto flex flex-col">
          {iframeSrc ? (
            <iframe
              src={iframeSrc}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className="w-full h-full flex-1 border-0"
              title="main-content"
            />
          ) : (
            defaultContent
          )}
        </main>
      </div>
    </div>
  );
}