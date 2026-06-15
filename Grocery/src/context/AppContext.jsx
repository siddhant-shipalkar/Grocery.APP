import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";

export const Appcontext = createContext();

export const AppcontexProvider = ({ children }) => {

  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  const [user, setUser] = useState(null); // change true/false to test
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
 const [products, setProducts] = useState([]);
 const [cartItems, setCartItems] = useState({});
 const [searchQuery,setSearchQuery] = useState({});


// Fetch All Products

 const fetchProducts = async () =>{
  setProducts(dummyProducts);
 }

//  Add Product to Card
  const addToCart = (itemId)=>{
  let cartData = structuredClone(cartItems);
  
  if(cartData[itemId]){
    cartData[itemId] += 1;
  }else{
    cartData[itemId] =1;
  }
  setCartItems(cartData);
  toast.success('Add to cart')
}

// Update Cart Item Quantity
const updateCartItem = (itemId, quantity) =>{
  let cartData = structuredClone(cartItems);
  cartData[itemId] = quantity;
  setCartItems(cartData);
  toast.success('Cart Updated')
}

// Remove Product form Cart
const removeFromCart = (itemId)=>{
let cartData = structuredClone(cartItems);
if(cartData[itemId]){
  cartData[itemId] -=1;
  if(cartData[itemId]===0){
    delete cartData[itemId];
  }
}
toast.success('Remove from cart');
setCartItems(cartData)
}

// Get Cart Item Count

const getCartCount = ()=>{
  let totalCount =0;
  for(const item in cartItems){
    totalCount += cartItems[item];
  }
  return totalCount;
}

// Get Cart Total Amount 

const getCartAmount = () =>{
  let totalAmount = 0;
  for(const item in cartItems){
    let itemInfo = products.find((product)=> product._id === item)
    if(cartItems[item] >0){
      totalAmount +=itemInfo.offerPrice * cartItems[item]
    }
  }
  return Math.floor(totalAmount * 100)/100;
}


 useEffect (()=>{
  fetchProducts();
 },[])

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    setProducts,
    currency,
    addToCart,
    updateCartItem,
    removeFromCart,
    cartItems,
    searchQuery,
    setSearchQuery,
    getCartAmount,
    getCartCount,
  };

  return (
    <Appcontext.Provider value={value}>
      {children}
    </Appcontext.Provider>
  );
};

export const useAppcontext = () => {
  return useContext(Appcontext);
};