import React from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppcontext } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { currency, addToCart, removeFromCart, cartItems } = useAppcontext();

  return product && (
    <div onClick={()=>{navigate(`/product/${product.category.toLowerCase()}/${product._id}`);scrollTo(0,0)}} className="border border-gray-500/20 rounded-md px-3 py-2 bg-white min-w-56 max-w-56 w-full">

      <div className="group cursor-pointer flex items-center justify-center px-2">
        <img
          className="group-hover:scale-105 transition max-w-36"
          src={product.image[0]}   // ✅ FIXED
          alt={product.name}
        />
      </div>

      <div className="text-gray-500/60 text-sm">

        <p>{product.category}</p>
  
        <p className="text-gray-700 font-medium text-lg truncate">
          {product.name}
        </p>

        <div className="flex items-center gap-0.5">
          {Array(5).fill('').map((_, i) => (
            <img 
              key={i} 
              className="w-3" 
              src={i < (product.rating || 4) ? assets.star_icon : assets.star_dull_icon} 
              alt="star" 
            />
          ))}
          <p>({product.rating || 4})</p>
        </div>

        <div className="flex items-end justify-between mt-3">

          <p className="text-base font-medium text-primary">
            {currency}{product.offerPrice}
            <span className="text-gray-500 text-xs line-through ml-1">
              {currency}{product.price}
            </span>
          </p>

          <div onClick={(e) =>{e.stopPropagation();}} className="text-primary">
            {!cartItems[product._id] ? (
              <button
                onClick={() => addToCart(product._id)}   // ✅ FIXED 
                className="flex items-center justify-center gap-1 bg-primary-100 border border-primary-300 w-16 h-8.5 rounded text-primary-600 font-medium cursor-pointer"
               >
                <img src={assets.cart_icon} alt="" />
                Add
              </button>
            ) : (  
             <div className="flex items-center justify-between w-20 h-9 bg-primary-100 rounded">

          <button
             onClick={() => removeFromCart(product._id)}
             className="w-7 h-7 flex items-center justify-center text-lg font-bold text-primary-600 hover:bg-primary-200 rounded"
             >
              -
          </button>

          <span className="text-sm font-medium text-center w-6">
             {cartItems[product._id]}
          </span>

           <button
             onClick={() => addToCart(product._id)}
              className="w-7 h-7 flex items-center justify-center text-lg font-bold text-primary-600 hover:bg-primary-200 rounded"
                >
                 +
            </button>

        </div> 
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;