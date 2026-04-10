import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

// Contoh data menu dengan 3 level
const staticMenus = [
  {
    name: 'Dashboard',
    icon: 'mdi-view-dashboard',
    route: '/dashboard',
    expandable: false,
  },
  {
    name: 'Manajemen',
    icon: 'mdi-folder-multiple',
    expandable: true,
    submenus: [
      {
        name: 'Produk',
        icon: 'mdi-package-variant',
        expandable: true,
        children: [
          {
            name: 'Daftar Produk',
            icon: 'mdi-format-list-bulleted',
            route: '/products/list',
            expandable: false,
          },
          {
            name: 'Tambah Produk',
            icon: 'mdi-plus-box',
            route: '/products/create',
            expandable: false,
          },
          {
            name: 'Kategori Produk',
            icon: 'mdi-tag-multiple',
            route: '/products/categories',
            expandable: false,
          },
        ],
      },
      {
        name: 'Pengguna',
        icon: 'mdi-account-group',
        expandable: true,
        children: [
          {
            name: 'Semua Pengguna',
            icon: 'mdi-account-multiple',
            route: '/users/list',
            expandable: false,
          },
          {
            name: 'Peran & Izin',
            icon: 'mdi-shield-account',
            route: '/users/roles',
            expandable: false,
          },
        ],
      },
      {
        name: 'Laporan',
        icon: 'mdi-chart-bar',
        route: '/reports',
        expandable: false,
      },
    ],
  },
  {
    name: 'Pengaturan',
    icon: 'mdi-cog',
    expandable: true,
    submenus: [
      {
        name: 'Umum',
        icon: 'mdi-settings',
        route: '/settings/general',
        expandable: false,
      },
      {
        name: 'Keamanan',
        icon: 'mdi-security',
        expandable: true,
        children: [
          {
            name: 'Ubah Password',
            icon: 'mdi-lock-reset',
            route: '/settings/security/password',
            expandable: false,
          },
          {
            name: '2FA',
            icon: 'mdi-two-factor-authentication',
            route: '/settings/security/2fa',
            expandable: false,
          },
        ],
      },
    ],
  },
];

export default function FuturisticSidebar({ isOpen, onClose, onNavigate }) {
  const { user } = useAuth();
  const [menus, setMenus] = useState(staticMenus);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [activeChildMenu, setActiveChildMenu] = useState(null); // level 3
  const [animating, setAnimating] = useState(false);
  const [nextState, setNextState] = useState({ menu: null, submenu: null, child: null });

  // Reset submenu/child ketika activeMenu berubah
  useEffect(() => {
    setActiveSubmenu(null);
    setActiveChildMenu(null);
  }, [activeMenu]);

  // Reset child ketika activeSubmenu berubah
  useEffect(() => {
    setActiveChildMenu(null);
  }, [activeSubmenu]);

  const handleTransition = (menu = null, submenu = null, child = null) => {
    setAnimating(true);
    setNextState({ menu, submenu, child });
    setTimeout(() => {
      setActiveMenu(menu);
      setActiveSubmenu(submenu);
      setActiveChildMenu(child);
      setAnimating(false);
    }, 300);
  };

  const handleClose = () => onClose();

  const handleBack = () => {
    if (activeChildMenu) {
      // Dari level 3 kembali ke level 2 (submenu)
      handleTransition(activeMenu, activeSubmenu, null);
    } else if (activeSubmenu) {
      // Dari level 2 kembali ke level 1 (menu)
      handleTransition(activeMenu, null, null);
    } else if (activeMenu) {
      // Dari level 1 kembali ke menu utama
      handleTransition(null, null, null);
    }
  };

  const getIconClass = (iconName) => {
    if (!iconName) return 'mdi-help-circle-outline';
    return iconName;
  };

  // Render menu utama (level 0)
  const renderMainMenus = () => (
    <div
      className={`grid gap-3 place-content-start transition-all duration-300 ${
        animating ? 'opacity-0 -translate-x-6' : 'opacity-100 translate-x-0'
      }`}
      style={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 129px))',
        gridAutoRows: '129px',
        justifyContent: 'center',
      }}
    >
      {menus.map((menu, idx) => (
        <button
          key={idx}
          onClick={() => {
            if (menu.expandable === false && menu.route) {
              onNavigate(menu.route);
              onClose();
            } else {
              handleTransition(menu, null, null);
            }
          }}
          className="w-[100px] sm:w-[129px] h-[100px] sm:h-[129px] flex flex-col items-center justify-center gap-2 rounded-xl bg-white/80 backdrop-blur-md shadow hover:scale-105 transition font-medium"
        >
          <i className={`${getIconClass(menu.icon)} text-3xl sm:text-4xl`}></i>
          <span className="text-xs sm:text-sm text-center px-1">{menu.name}</span>
        </button>
      ))}
    </div>
  );

  // Render submenu (level 2)
  const renderSubmenus = () => {
    if (!activeMenu || !activeMenu.submenus) return null;
    return (
      <div
        className={`grid gap-3 place-content-start transition-all duration-300 ${
          animating ? 'opacity-0 translate-x-6' : 'opacity-100 translate-x-0'
        }`}
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 129px))',
          gridAutoRows: '129px',
          justifyContent: 'center',
        }}
      >
        {activeMenu.submenus.map((sub, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (sub.expandable === false && sub.route) {
                onNavigate(sub.route);
                onClose();
              } else {
                handleTransition(activeMenu, sub, null);
              }
            }}
            className="w-[100px] sm:w-[129px] h-[100px] sm:h-[129px] flex flex-col items-center justify-center gap-2 rounded-xl bg-white/80 backdrop-blur-md shadow hover:scale-105 transition font-medium"
          >
            <i className={`${getIconClass(sub.icon)} text-3xl sm:text-4xl`}></i>
            <span className="text-xs sm:text-sm text-center px-1">{sub.name}</span>
          </button>
        ))}
      </div>
    );
  };

  // Render child submenu (level 3)
  const renderChildMenus = () => {
    if (!activeSubmenu || !activeSubmenu.children) return null;
    return (
      <div
        className={`grid gap-3 place-content-start transition-all duration-300 ${
          animating ? 'opacity-0 translate-x-6' : 'opacity-100 translate-x-0'
        }`}
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 120px))',
          gridAutoRows: '120px',
          justifyContent: 'center',
        }}
      >
        {activeSubmenu.children.map((child, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (child.expandable === false && child.route) {
                onNavigate(child.route);
                onClose();
              } else {
                // Bisa dikembangkan untuk level 4 jika diperlukan
                handleTransition(activeMenu, activeSubmenu, child);
              }
            }}
            className="w-[90px] sm:w-[120px] h-[90px] sm:h-[120px] flex flex-col items-center justify-center gap-1 rounded-xl bg-white/50 backdrop-blur-sm border border-white/30 hover:bg-blue-50 hover:scale-105 transition font-medium text-sm"
          >
            <i className={`${getIconClass(child.icon)} text-2xl sm:text-3xl`}></i>
            <span className="text-center truncate text-xs sm:text-sm px-1">{child.name}</span>
          </button>
        ))}
      </div>
    );
  };

  // Render konten berdasarkan level
  const renderContent = () => {
    if (activeChildMenu) {
      // Jika ada level 3 yang dipilih, bisa render detail atau tetap grid
      // Karena biasanya level 3 adalah leaf, kita bisa langsung handle di onClick.
      // Tapi jika ingin menampilkan level 3, gunakan renderChildMenus
      // Di sini kita asumsikan level 3 hanya sebagai navigasi, tidak punya children lagi.
      return renderChildMenus();
    }
    if (activeSubmenu) {
      return renderChildMenus(); // level 3
    }
    if (activeMenu) {
      return renderSubmenus(); // level 2
    }
    return renderMainMenus(); // level 1
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Glassy Overlay */}
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-black/20 backdrop-blur-lg transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Floating Panel */}
      <div
        className={`
          absolute top-5 left-1/2 -translate-x-1/2
          w-[95%] max-w-[1008px] h-[90vh] max-h-[90vh]
          bg-white/70 backdrop-blur-xl
          rounded-[32px]
          shadow-[0_20px_40px_rgba(0,0,0,0.2)]
          flex flex-col
          origin-top
          transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${isOpen ? 'opacity-100 translate-y-0 scale-y-100' : 'opacity-0 -translate-y-6 scale-y-[0.96]'}
        `}
      >
        {/* Header */}
        {user && (
          <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md rounded-t-[32px] shadow-md h-10 flex items-center justify-center relative px-4">
            {(activeMenu || activeSubmenu || activeChildMenu) && (
              <button
                onClick={handleBack}
                className="absolute left-4 h-7 w-7 rounded-full bg-orange-100 hover:bg-orange-200 flex items-center justify-center transition"
              >
                <i className="mdi mdi-arrow-left text-orange-600 text-lg"></i>
              </button>
            )}

            <div className="h-8 w-8 p-1 rounded-full flex items-center justify-center border-2 border-gray-300">
              <i className="mdi mdi-hexagon-multiple-outline text-teal-600 text-xl"></i>
            </div>

            <button
              onClick={handleClose}
              className="absolute right-4 h-7 w-7 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition"
            >
              <i className="mdi mdi-close text-red-600 text-lg"></i>
            </button>
          </div>
        )}

        {/* Scroll Area */}
        <div className="flex-1 overflow-auto px-4 py-4">
          {renderContent()}
        </div>

        {/* Footer */}
        <div className="bg-white/80 backdrop-blur-md p-3 rounded-b-[32px] shadow-inner">
          <span className="text-gray-500 text-sm text-center block">Powered By @StructApp</span>
        </div>
      </div>
    </div>
  );
}