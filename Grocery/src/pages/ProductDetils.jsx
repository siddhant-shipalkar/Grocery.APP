import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppcontext } from "../context/AppContext";
import { assets } from "../assets/assets";

const ProductDetails = () => {
  const { id, category } = useParams();
  
  // Trim the ID to remove any extra spaces
  const trimmedId = id?.trim();

  const { products, navigate, currency, addToCart } = useAppcontext();

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);

  const product = products && products.length > 0 ? products.find((item) => item._id === trimmedId) : null;

  // Related Products
  useEffect(() => {
    if (products && products.length > 0 && category) {
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
      setRelatedProducts(productsCopy.slice(0, 5));
    }
  }, [products, category]);

  // Thumbnail
  useEffect(() => {
    if (product && product.image && product.image.length > 0) {
      setThumbnail(product.image[0]);
    }
  }, [product]);

  if (!products || products.length === 0) {
    return <div className="text-center py-10 text-gray-500">Loading products...</div>;
  }

  if (!product) {
    return <div className="text-center py-10 text-gray-500">Product not found</div>;
  }

  return (
    <div className="mt-12">

        {/* Breadcrumb */}
        <p>
          <Link to="/">Home</Link> /
          <Link to="/products"> Products</Link> /
          <Link to={`/products/${product.category.toLowerCase()}`}>
            {" "} {product.category}
          </Link> /
          <span className="text-primary-500"> {product.name}</span>
        </p>

        <div className="flex flex-col md:flex-row gap-16 mt-4">

          {/* Images */}
          <div className="flex gap-3">
            <div className="flex flex-col gap-3">
              {product.image.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setThumbnail(img)}
                  className="border max-w-24 border-gray-300 rounded overflow-hidden cursor-pointer"
                >
                  <img src={img} alt={`thumb-${index}`} />
                </div>
              ))}
            </div>

            <div className="border border-gray-300 max-w-100 rounded overflow-hidden">
              <img
                src={thumbnail}
                alt="product"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="text-sm w-full md:w-1/2">
            <h1 className="text-3xl font-medium">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-1">
              {Array(5).fill("").map((_, i) => (
                <img
                  key={i}
                  className="w-4"
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt=""
                />
              ))}
              <p className="ml-2">(4)</p>
            </div>

            {/* Price */}
            <div className="mt-6">
              <p className="text-gray-500 line-through">
                MRP: {currency}{product.price}
              </p>
              <p className="text-2xl font-medium">
                {currency}{product.offerPrice}
              </p>
              <span className="text-gray-500 text-sm">
                (inclusive of all taxes)
              </span>
            </div>

            {/* Description */}
            <p className="text-base font-medium mt-6">About Product</p>
            <ul className="list-disc ml-4 text-gray-500">
              {product.description.map((desc, index) => (
                <li key={index}>{desc}</li>
              ))}
            </ul>

            {/* Buttons */}
            <div className="flex items-center mt-10 gap-4">
              <button
                onClick={() => addToCart(product._id)}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200"
              >
                Add to Cart
              </button>

              <button
                onClick={() => {
                  addToCart(product._id);
                  navigate("/cart");
                }}
                className="w-full py-3 bg-primary text-white hover:bg-primary-600"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related Products (Optional but working) */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-medium mb-4 text-center">Related Products</h2>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {relatedProducts.map((item) => (
                <div
                  key={item._id}
                  onClick={() =>
                    navigate(`/product/${item.category.toLowerCase()}/${item._id}`)
                  }
                  className="cursor-pointer border p-2" 
                >
                  <img src={item.image[0]} alt="" />
                  <p className="text-sm mt-2">{item.name}</p>
                </div>
              ))}
            </div>
             <div className="flex justify-center">
                 <button  onClick={() => {navigate(`/products`); scrollTo(0,0)}}  className="cursor-pointer px-12 my-16 py-2.5 border rounded text-primary hover:bg-primary/10 transition"> See more </button>
            </div>
          </div>
        )}

      </div>
  );
};

export default ProductDetails;