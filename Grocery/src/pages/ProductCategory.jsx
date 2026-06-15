import React from 'react'
import { useAppcontext } from '../context/AppContext'
import { useParams } from 'react-router-dom'
import { categories } from '../assets/assets'
import ProductCard from '../components/ProductCard'

const ProductCategory = () => {

  const { products } = useAppcontext()
  const { category } = useParams()

  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category.toLowerCase()
  )

  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase()
  )

  return (
    <div className='mt-16'>

      {/* Category Title */}
      {searchCategory && (
        <div className='flex flex-col items-start w-max'>
          <p className='text-2xl font-medium'>
            {searchCategory.text.toUpperCase()}
          </p>
          <div className='w-16 h-0.5 bg-primary rounded-full'></div>
        </div>
      )}

      {/* Products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6'>
        {filteredProducts.map((product, index) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

    </div>
  )
}

export default ProductCategory