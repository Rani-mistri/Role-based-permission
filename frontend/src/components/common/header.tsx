
"use client";
import { useMenuToggle } from './useMenuToggle';
import './styles.css';
import { Menu, User, LogOut, Settings, ChevronDown } from 'lucide-react';
import { ROUTES } from '@/src/constants/auth.contstant';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { useAuth } from '@/src/context/AuthContext';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { isMenuOpen, toggleMenu } = useMenuToggle();
  const { user, logout } = useAuth();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isLogin = pathname === ROUTES.LOGIN;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsProfileOpen(false);
    router.push(ROUTES.LOGIN);
  };

  return (
    <header className="relative z-50 shadow-lg px-3 py-2 bg-white">
      <nav className="flex justify-between items-center">
        <div className={`navlinks w-[130px] md:w-[200px] flex items-center ${isMenuOpen ? 'open' : ''}`}>
          <img src="/assets/images/hello2.jpg" alt="LOGO" className='h-12' />
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-3">
          <div className="navLinks duration-500 absolute md:static md:w-auto w-full md:h-auto h-[85vh] bg-white flex md:items-center gap-[1.5vw] top-[100%] left-[-100%] px-5 md:py-0 py-5 ">
            <ul className="flex md:flex-row flex-col md:items-center md:gap-[2vw] gap-8">
              <li className="relative max-w-fit pr-3 md:pr-0  after:bg-linear-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300"><a href="#">Home</a></li>
              <li className="relative max-w-fit pr-3 md:pr-0  after:bg-linear-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300"><a href="#">Online Anime</a></li>
              <li className="relative max-w-fit pr-3 md:pr-0  after:bg-linear-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300"><a href="#">Online Movie</a></li>
              <li className="relative max-w-fit pr-3 md:pr-0  after:bg-linear-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300"><a href="#">Our Process</a></li>
              <li className="relative max-w-fit pr-3 md:pr-0  after:bg-linear-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300"><a href="#">Plans</a></li>
              <li className="relative max-w-fit pr-3 md:pr-0  after:bg-linear-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300"><a href="#">Blogs</a></li>
            </ul>
          </div>
        </div>

        {/* Auth Actions / Profile Section */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-full transition-all"
              >
                <div className="flex items-center gap-2">
                  <span className="hidden md:block text-sm font-semibold text-gray-700">
                    {user.name}
                  </span>
                  <img
                    src={user.avatar || "/assets/images/default-avatar.png"}
                    className="w-10 h-10 border-2 border-[#5356e3] rounded-full object-cover"
                    alt="User"
                  />
                  <ChevronDown size={16} className={`text-gray-500 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl py-2 animate-in fade-in zoom-in duration-200">
                  <div className="px-4 py-2 border-b border-gray-100 md:hidden">
                    <p className="text-sm font-bold truncate">{user.name} </p>
                  </div>

                  <button onClick={() => {
                    router.push('/profile'); 
                    setIsProfileOpen(false);
                  }}
                    className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <User size={16} className="mr-2 text-[#5356e3]" />
                    Profile Details
                  </button>

                  <button onClick={() => {
                    router.push('/dashboard'); 
                    setIsProfileOpen(false);
                  }}
                    className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <User size={16} className="mr-2 text-[#5356e3]" />
                   Dashboard
                  </button>

                  <button onClick={() => { router.push('/setting'); setIsProfileOpen(false); }} className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <Settings size={16} className="mr-2" /> Settings
                  </button>

                  <hr className="my-1 border-gray-100" />

                  <button onClick={handleLogout} className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                    <LogOut size={16} className="mr-2" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : isLogin ? (
            <button
              type="button"
              className="bg-linear-to-br from-[#2b68e0] to-[#e710ea] text-white px-6 py-2 rounded-full font-bold shadow-md hover:opacity-90"
              onClick={() => router.push(ROUTES.REGISTER)}
            >
              Register
            </button>
          ) : (
            <button
              type="button"
              className="bg-linear-to-br from-[#2b68e0] to-[#e710ea] text-white px-6 py-2 rounded-full font-bold shadow-md hover:opacity-90"
              onClick={() => router.push(ROUTES.LOGIN)}
            >
              Login
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <Menu onClick={toggleMenu} className="text-[30px] cursor-pointer md:hidden text-gray-700" />
        </div>
      </nav>
    </header>
  );
}
