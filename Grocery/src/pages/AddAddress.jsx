import React, { useState } from 'react'
import { assets } from '../assets/assets'

// ✅ Input Field Component (fixed)
const InputField = ({ type, placeholder, name, handleChange, value }) => (
  <input
    className="w-full px-3 py-2.5 border border-gray-300 rounded outline-none text-gray-600 focus:border-primary transition"
    type={type}
    placeholder={placeholder}
    name={name}
    value={value}
    onChange={handleChange}
  />
)

const AddAddress = () => {

  // ✅ State inside component
  const [address, setAddress] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
  })

  // ✅ Handle Change
  const handleChange = (e) => {
    const { name, value } = e.target
    setAddress((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // ✅ Submit
  const onSubmitHandler = (e) => {
    e.preventDefault()
  }

  return (
    <div className='mt-16 pb-16 px-4 md:px-10'>

      <p className='text-2xl md:text-3xl text-gray-500'>
        Add Shipping <span className='font-semibold text-primary'>Address</span>
      </p>

      <div className='flex flex-col-reverse md:flex-row justify-between items-center gap-10 mt-10'> 
        
        {/* LEFT SIDE */}
        <div className='flex-1 max-w-md w-full'>
          <form onSubmit={onSubmitHandler} className='space-y-3 mt-6 text-sm'>

            <div className='flex gap-3'>
              <InputField
                name="firstName"
                type="text"
                placeholder="First Name"
                value={address.firstName}
                handleChange={handleChange}
              />

              <InputField
                name="lastName"
                type="text"
                placeholder="Last Name"
                value={address.lastName}
                handleChange={handleChange}
              />
            </div>

            <InputField
              name="email"
              type="email"
              placeholder="Email"
              value={address.email}
              handleChange={handleChange}
            />

            <InputField
              name="street"
              type="text"
              placeholder="Street"
              value={address.street}
              handleChange={handleChange}
            />

            <div className='flex gap-3'>
              <InputField
                name="city"
                type="text"
                placeholder="City"
                value={address.city}
                handleChange={handleChange}
              />

              <InputField
                name="state"
                type="text"
                placeholder="State"
                value={address.state}
                handleChange={handleChange}
              />
            </div>

            <div className='flex gap-3'>
              <InputField
                name="zipCode"
                type="text"
                placeholder="Zip Code"
                value={address.zipCode}
                handleChange={handleChange}
              />

              <InputField
                name="country"
                type="text"
                placeholder="Country"
                value={address.country}
                handleChange={handleChange}
              />
            </div>

            <InputField
              name="phone"
              type="text"
              placeholder="Phone"
              value={address.phone}
              handleChange={handleChange}
            />

            <button className='w-full bg-primary text-white py-2 rounded hover:bg-primary-dull transition'>
              Save Address
            </button>

          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className='flex-1 flex justify-center'>
          <img 
            className='max-w-xs md:max-w-md w-full'
            src={assets.add_address_image} 
            alt="address"
          />
        </div>

      </div>
    </div>
  ) 
}

export default AddAddress