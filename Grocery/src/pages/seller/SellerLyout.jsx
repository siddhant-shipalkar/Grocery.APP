import { Link, NavLink, Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useAppcontext } from "../../context/AppContext";

const SellerLayout = () => {

  const { setIsSeller } = useAppcontext();

  const sidebarLinks = [
    { name: "Add Product", path: "/seller", icon: assets.add_icon },
    { name: "Product List", path: "/seller/product-list", icon: assets.product_list_icon },
    { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
  ];

  const logout = () => {
    setIsSeller(false);
  };

  return (
    <>
      {/* TOP NAV */}
      <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white">
        <Link to={'/'}>
          <img src={assets.logo} alt="logo" className="cursor-pointer w-32 md:w-36" />
        </Link>

        <div className="flex items-center gap-5 text-gray-500">
          <p>Hi! Admin</p>
          <button
            onClick={logout}
            className="border rounded-full text-sm px-4 py-1 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex">

        {/* SIDEBAR */}
        <div className="md:w-64 w-16 min-h-screen border-r border-gray-300 pt-4 flex flex-col">

          {sidebarLinks.map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/seller"}
              className={({ isActive }) =>
                `flex items-center py-3 px-4 gap-3 transition-all
                ${
                  isActive
                    ? "bg-primary text-white border-r-4 md:border-r-[6px] border-primary"
                    : "hover:bg-gray-100"
                }`
              }
            >
              <img src={item.icon} alt="" className="w-6 h-6" />
              <p className="md:block hidden">{item.name}</p>
            </NavLink>
          ))}
        </div>

        {/* CONTENT */}
        <div className="flex-1 p-6">    
          <Outlet />
        </div>

      </div>
    </>
  );
};

export default SellerLayout; 