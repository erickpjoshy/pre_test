'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { GoHeart } from 'react-icons/go';
import { IoCartOutline } from 'react-icons/io5';
import { useStateStore } from '@/stores/stateStore';
import LoginComponent from './LoginComponent';
import RegisterComponent from './RegisterComponent';
import { RiCloseLargeFill } from 'react-icons/ri';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ProfileAddressIcon,
  ProfileCourseIcon,
  ProfileExamIcon,
  ProfileLogoutIcon,
  ProfileNotificationIcon,
  ProfileOrderIcon,
  ProfileSecurityIcon,
  ProfileSupportIcon,
  ProfileUserIcon,
  UserIcon,
} from '@/public/assets/SvgIcons';
import { useAuthStore } from '@/stores/authStore';
import { useCartCount } from '@/services/api';
import { useRouter } from 'next/navigation';
import { MdOutlineArrowForwardIos } from 'react-icons/md';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const logout = useAuthStore(state => state.logout);

  // Add hydration state
  const [isHydrated, setIsHydrated] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const {
    isLoginModalOpen,
    toggleLoginModal,
    isRegisterModalOpen,
    toggleRegisterModal,
  } = useStateStore();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const [isProfileContentVisible, setIsProfileContentVisible] = useState(false);

  const toggleContent = () => setIsContentVisible(!isContentVisible);
  const toggleProfileContent = () =>
    setIsProfileContentVisible(!isProfileContentVisible);

  // Handle hydration
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isContentVisible || isProfileContentVisible) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [isContentVisible, isProfileContentVisible]);

  // Always call the hook, but conditionally use its data
  const { data: cartCount = 0 } = useCartCount();

  // Helper function to get active class for navigation links
  const getLinkClass = (
    href: string,
    isActiveClass: string,
    inactiveClass: string
  ) => {
    const isActive = pathname === href;
    return isActive ? isActiveClass : inactiveClass;
  };

  // Helper for partial matching (e.g., /profile/*)
  const getPartialLinkClass = (
    href: string,
    isActiveClass: string,
    inactiveClass: string
  ) => {
    const isActive = pathname.startsWith(href);
    return isActive ? isActiveClass : inactiveClass;
  };

  // Check if user is authenticated (only after hydration)
  const userIsAuthenticated = isHydrated && isAuthenticated();

  return (
    <>
      <header className="relative pb-24">
        <nav className="bg-white fixed w-full z-30 top-0 start-0 py-4 sm:py-6">
          <div className="container flex flex-wrap items-center justify-between mx-auto">
            <div className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer">
              <Logo />
            </div>
            <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
              <div className="hidden md:flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    userIsAuthenticated
                      ? router.push('/wishlist')
                      : toggleLoginModal()
                  }
                  className="border-primary border-[1px] rounded-full p-2 w-10 h-10 flex items-center justify-center cursor-pointer"
                >
                  <GoHeart className="text-xl text-primary" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    userIsAuthenticated
                      ? router.push('/cart')
                      : toggleLoginModal();
                  }}
                  className="relative border-primary border-[1px] rounded-full p-2 w-10 h-10 flex items-center justify-center cursor-pointer"
                >
                  <IoCartOutline className="text-xl text-primary" />
                  {userIsAuthenticated && cartCount > 0 && (
                    <div className="absolute -bottom-2 right-0">
                      <div className="bg-ruby rounded-full w-4 h-4 text-[8px] flex items-center justify-center text-white">
                        {cartCount}
                      </div>
                    </div>
                  )}
                </button>

                {/* Prevent hydration mismatch by showing consistent state until hydrated */}
                {!isHydrated ? (
                  // Show login button during SSR to match initial server render
                  <button
                    type="button"
                    onClick={toggleLoginModal}
                    className="bg-primary border-primary border-[1px] rounded-xl px-6 py-2 flex items-center justify-center text-white font-semibold hover:bg-white hover:text-primary transition-all duration-300 ease-in-out cursor-pointer"
                  >
                    Login
                  </button>
                ) : userIsAuthenticated ? (
                  <button
                    type="button"
                    onClick={() => router.push('/profile/myprofile')}
                    className="bg-primary border-primary border-[1px] rounded-xl px-6 py-2 flex items-center justify-center text-white font-semibold hover:bg-white hover:text-primary transition-all duration-300 ease-in-out cursor-pointer"
                  >
                    Profile
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={toggleLoginModal}
                    className="bg-primary border-primary border-[1px] rounded-xl px-6 py-2 flex items-center justify-center text-white font-semibold hover:bg-white hover:text-primary transition-all duration-300 ease-in-out cursor-pointer"
                  >
                    Login
                  </button>
                )}
              </div>

              {userIsAuthenticated && (
                <button
                  type="button"
                  className="flex justify-center items-center md:hidden cursor-pointer"
                  onClick={toggleProfileContent}
                >
                  <div className="flex justify-center items-center w-7 h-7 p-1 rounded-full md:hidden bg-gray-200">
                    <UserIcon />
                  </div>
                </button>
              )}

              <button
                type="button"
                onClick={toggleContent}
                className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 cursor-pointer"
                aria-controls="navbar-sticky"
                aria-expanded={isContentVisible ? 'true' : 'false'}
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 17 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 1h15M1 7h15M1 13h15"
                  />
                </svg>
              </button>
            </div>

            <div
              className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
              id="navbar-sticky"
            >
              <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 md:flex-row md:mt-0 md:border-0 md:bg-white">
                <li>
                  <Link
                    href="/"
                    className={getLinkClass(
                      '/',
                      'text-primary rounded hover:text-black transition-all duration-300 ease-in-out',
                      'text-gray-900 hover:text-primary'
                    )}
                    aria-current={pathname === '/' ? 'page' : undefined}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/test-series"
                    className={getLinkClass(
                      '/test-series/',
                      'text-primary rounded hover:text-black transition-all duration-300 ease-in-out',
                      'text-gray-900 hover:text-primary'
                    )}
                    aria-current={
                      pathname === '/test-series' ? 'page' : undefined
                    }
                  >
                    Exam Series
                  </Link>
                </li>
                <li>
                  <Link
                    href="/all-courses"
                    className={getLinkClass(
                      '/all-courses/',
                      'text-primary rounded hover:text-black transition-all duration-300 ease-in-out',
                      'text-gray-900 hover:text-primary'
                    )}
                    aria-current={
                      pathname === '/all-courses' ? 'page' : undefined
                    }
                  >
                    Online Programs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/product-shop"
                    className={getLinkClass(
                      '/product-shop',
                      'text-primary rounded hover:text-black transition-all duration-300 ease-in-out',
                      'text-gray-900 hover:text-primary'
                    )}
                    aria-current={
                      pathname === '/product-shop' ? 'page' : undefined
                    }
                  >
                    Buy Online
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className={getLinkClass(
                      '/about',
                      'text-primary rounded hover:text-black transition-all duration-300 ease-in-out',
                      'text-gray-900 hover:text-primary'
                    )}
                    aria-current={pathname === '/about' ? 'page' : undefined}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className={getLinkClass(
                      '/contact',
                      'text-primary rounded hover:text-black transition-all duration-300 ease-in-out',
                      'text-gray-900 hover:text-primary'
                    )}
                    aria-current={pathname === '/contact' ? 'page' : undefined}
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Login Modal */}
      <LoginComponent
        isLoginModalOpen={isLoginModalOpen}
        toggleLoginModal={toggleLoginModal}
        toggleRegisterModal={toggleRegisterModal}
      />
      <RegisterComponent
        isRegisterModalOpen={isRegisterModalOpen}
        toggleRegisterModal={toggleRegisterModal}
        toggleLoginModal={toggleLoginModal}
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {isContentVisible && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="absolute top-0 left-10 right-0 bg-white p-4 shadow-lg md:hidden z-40 h-full"
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.5 }}
            >
              <div className="flex justify-end mt-2">
                <RiCloseLargeFill
                  className="cursor-pointer"
                  onClick={toggleContent}
                />
              </div>
              <div className="flex flex-col gap-4 my-10">
                <Link
                  href="/"
                  onClick={toggleContent}
                  className={`flex justify-between cursor-pointer items-center border-[1px] border-[#0000001a] rounded-lg px-2 py-2 ${
                    pathname === '/'
                      ? 'text-primary'
                      : 'text-gray-900 hover:text-primary'
                  }`}
                  aria-current={pathname === '/' ? 'page' : undefined}
                >
                  <p>Home</p>
                  <MdOutlineArrowForwardIos />
                </Link>

                <Link
                  href="/test-series"
                  onClick={toggleContent}
                  className={`flex justify-between cursor-pointer items-center border-[1px] border-[#0000001a] rounded-lg px-2 py-2 ${
                    pathname === '/test-series'
                      ? 'text-primary'
                      : 'text-gray-900 hover:text-primary'
                  }`}
                  aria-current={
                    pathname === '/test-series' ? 'page' : undefined
                  }
                >
                  <p>Exam Series</p>
                  <MdOutlineArrowForwardIos />
                </Link>

                <Link
                  href="/all-courses"
                  onClick={toggleContent}
                  className={`flex justify-between cursor-pointer items-center border-[1px] border-[#0000001a] rounded-lg px-2 py-2 ${
                    pathname === '/all-courses'
                      ? 'text-primary'
                      : 'text-gray-900 hover:text-primary'
                  }`}
                  aria-current={
                    pathname === '/all-courses' ? 'page' : undefined
                  }
                >
                  <p>Online Programs</p>
                  <MdOutlineArrowForwardIos />
                </Link>

                <Link
                  href="/product-shop"
                  onClick={toggleContent}
                  className={`flex justify-between cursor-pointer items-center border-[1px] border-[#0000001a] rounded-lg px-2 py-2 ${
                    pathname === '/product-shop'
                      ? 'text-primary'
                      : 'text-gray-900 hover:text-primary'
                  }`}
                  aria-current={
                    pathname === '/product-shop' ? 'page' : undefined
                  }
                >
                  <p>Buy Online</p>
                  <MdOutlineArrowForwardIos />
                </Link>

                <Link
                  href="/about"
                  onClick={toggleContent}
                  className={`flex justify-between cursor-pointer items-center border-[1px] border-[#0000001a] rounded-lg px-2 py-2 ${
                    pathname === '/about'
                      ? 'text-primary'
                      : 'text-gray-900 hover:text-primary'
                  }`}
                  aria-current={pathname === '/about' ? 'page' : undefined}
                >
                  <p>About Us</p>
                  <MdOutlineArrowForwardIos />
                </Link>

                <Link
                  href="/contact"
                  onClick={toggleContent}
                  className={`flex justify-between cursor-pointer items-center border-[1px] border-[#0000001a] rounded-lg px-2 py-2 ${
                    pathname === '/contact'
                      ? 'text-primary'
                      : 'text-gray-900 hover:text-primary'
                  }`}
                  aria-current={pathname === '/contact' ? 'page' : undefined}
                >
                  <p>Contact Us</p>
                  <MdOutlineArrowForwardIos />
                </Link>
                {!userIsAuthenticated && (
                  <div
                    className="flex justify-center cursor-pointer items-center bg-primary rounded-lg px-2 py-2 text-white"
                    onClick={() => {
                      toggleLoginModal();
                      toggleContent();
                    }}
                  >
                    <p>Login</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Menu (Mobile) */}
      <AnimatePresence>
        {isProfileContentVisible && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="absolute top-0 left-10 right-0 bg-white p-4 shadow-lg md:hidden z-40 h-full"
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.5 }}
            >
              <div className="flex justify-end">
                <RiCloseLargeFill
                  className="cursor-pointer"
                  onClick={toggleProfileContent}
                />
              </div>
              <aside className="flex flex-col gap-4 my-10">
                <Link
                  href="/profile/myprofile"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/myprofile'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileUserIcon />
                  <p className="text-sm">My Profile</p>
                </Link>

                <Link
                  href="/profile/address"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/address'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileAddressIcon />
                  <p className="text-sm">Address</p>
                </Link>

                <Link
                  href="/profile/myorders"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/myorders'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileOrderIcon />
                  <p className="text-sm">My Order</p>
                </Link>

                <Link
                  href="/profile/mycourses"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/mycourses'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileCourseIcon />
                  <p className="text-sm">My Courses</p>
                </Link>

                <Link
                  href="/profile/myexams"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/myexams'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileExamIcon />
                  <p className="text-sm">My Exams</p>
                </Link>

                <Link
                  href="/profile/notifications"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/notifications'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileNotificationIcon />
                  <p className="text-sm">Notification</p>
                </Link>

                <Link
                  href="/profile/security-privacy"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/security-privacy'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileSecurityIcon />
                  <p className="text-sm">Security & Privacy</p>
                </Link>

                <Link
                  href="/profile/preamble-support"
                  onClick={toggleProfileContent}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-colors border-[1px] ${
                    pathname === '/profile/preamble-support'
                      ? 'bg-opal hover:bg-opal/90'
                      : 'bg-white hover:bg-opal/90'
                  }`}
                >
                  <ProfileSupportIcon />
                  <p className="text-sm">Preamble Support</p>
                </Link>

                <button
                  onClick={() => {
                    toggleProfileContent();
                    handleLogout();
                  }}
                  className="flex items-center gap-3 px-4 py-2 rounded-xl transition-colors hover:bg-opal/90 border-[1px] cursor-pointer"
                >
                  <ProfileLogoutIcon />
                  <p className="text-red-500 text-sm">Log Out</p>
                </button>
              </aside>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
