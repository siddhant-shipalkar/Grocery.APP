import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useAppcontext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const profileRef = React.useRef(null);

  const {
    user,
    setUser,
    navigate,
    setShowUserLogin,
    setSearchQuery,
    searchQuery,
    getCartCount,
  } = useAppcontext();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Navigate to products when searching
  useEffect(() => {
    if (searchQuery && searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery]);

  const logout = () => {
    setUser(null);
    setProfileOpen(false);
    navigate("/");
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative">

      {/* Logo */}
      <NavLink
        to="/"
        onClick={() => {
          setOpen(false);
          setSearchQuery("");
        }}
      >
        <img
          src={assets.logo}
          alt="logo"
          className="h-10 hover:opacity-80 transition"
        />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">

        <NavLink to="/" className="hover:text-primary">Home</NavLink>
        <NavLink to="/products" className="hover:text-primary">All Products</NavLink>
        {/* <NavLink to="/contact" className="hover:text-primary">Contact</NavLink> */}

        {user && (
          <NavLink to="/orders" className="hover:text-primary">
            My Orders
          </NavLink>
        )}

        {/* Search */}
        <div className="hidden lg:flex items-center gap-2 border border-gray-300 px-3 rounded-full">
          
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-1.5 w-full bg-transparent outline-none"
            type="text"
            placeholder="Search products"
          />

          <img src={assets.search_icon} alt="search" className="w-4" />
        </div>

        {/* Cart */}
        <div
          onClick={() => navigate("/cart")}
          className="relative cursor-pointer"
        >
          <img src={assets.cart_icon} alt="cart" className="w-6" />
          <span className="absolute -top-2 -right-2 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {getCartCount()}
          </span>
        </div>

        {/* Auth */}
        {!user ? (
          <button
            onClick={() => setShowUserLogin(true)}
            className="px-6 py-2 bg-primary text-white rounded-full"
          >
            Login
          </button>
        ) : (
          <div ref={profileRef} className="relative">

            <img
              onClick={() => setProfileOpen(!profileOpen)}
              src={assets.profile_icon}
              className="w-10 cursor-pointer"
              alt="profile"
            />

            {profileOpen && (
              <ul className="absolute top-12 right-0 bg-white shadow-lg border py-2 rounded-md text-sm z-50 min-w-30">

                <li
                  onClick={() => {
                    navigate("/orders");
                    setProfileOpen(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  My Orders
                </li>

                <li
                  onClick={logout}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Logout
                </li>

              </ul>
            )}
          </div>
        )}
      </div>

      {/* Mobile Menu Button */}

        <div className="flex items-center gap-6 sm:hidden">
           <div onClick={() => navigate("/cart")} className="flex items-center gap-2 cursor-pointer" >
               <img src={assets.cart_icon} alt="cart" className="w-5" />
              <span className="bg-primary text-white px-2 rounded-full text-xs">
                3
             </span>
        </div>
            <button onClick={() => setOpen(!open)} className=" text-2xl">
              ☰
              </button>
        </div>

    

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-15 left-0 w-full bg-white shadow-md py-4 flex-col gap-3 px-5 text-sm sm:hidden`}
      >
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/products" onClick={() => setOpen(false)}>Products</NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>

        {user && (
          <NavLink to="/orders" onClick={() => setOpen(false)}>
            My Orders
          </NavLink>
        )}

        {/* Cart */}
        {/* <div
          onClick={() => navigate("/cart")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <img src={assets.cart_icon} alt="cart" className="w-5" />
          <span className="bg-primary text-white px-2 rounded-full text-xs">
            3
          </span>
        </div> */}

        {!user ? (
          <button
            onClick={() => {
              setShowUserLogin(true);
              setOpen(false);
            }}
            className="px-6 py-2 bg-primary text-white rounded-full"
          >
            Login
          </button>
        ) : (
          <button
            onClick={logout}
            className="px-6 py-2 bg-primary text-white rounded-full"
          >
            Logout
          </button>
        )}
      </div>

    </nav>
  );
};

export default Navbar;