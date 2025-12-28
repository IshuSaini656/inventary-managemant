import React, { useState, useEffect } from "react";
import axios from "axios"
import { useProduct } from "../global/Custom_hook";

const AddProduct = ({ isedit, closeModal }) => {
  const {refresh ,setRefresh ,setModal} = useProduct()

  // onClose prop pass karenge

  const [product, setProduct] = useState({
    category: isedit?.data?.category || "",
    price: isedit?.data?.price || "",
    quantity: isedit?.data?.quantity || "",
  });


  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/product/products",
        product
      );
      // console.log(res.data.message);
      closeModal()
       setModal({
         open: true,
         title: "Product Added successfully",
         message: "your all details of product added successfully",
         
       });
      setRefresh(!refresh)
    } catch (error) {
      console.log(error.message);
    }
  };
  
  const handleEdit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axios.put(
        `http://localhost:5000/api/product/products/${isedit.data._id}`,
        product
      );
      // console.log(res.data.message);
      closeModal()
      setModal({
        open: true,
        title: "Product updated",
        message: "Your changes have been saved successfully.",
      });
      setRefresh(!refresh)
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="relative max-w-sm mx-auto bg-white shadow-lg rounded-lg p-6">
      {/* Close Button */}

      <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
        {isedit.value} Product
      </h2>

      <form
        onSubmit={isedit.value == "Add" ? handleSubmit : handleEdit}
        className="space-y-4"
      >
        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          >
            <option value="">Select Category</option>
            <option value="shirt">Shirt</option>
            <option value="shoes">Shoes</option>
            <option value="pant">Pant</option>
            <option value="jackets">Jackets</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price
          </label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter price"
            required
          />
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Quantity
          </label>
          <input
            type="number"
            name="quantity"
            value={product.quantity}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter quantity"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition"
        >
          {isedit.value == "Add" ? "Add" : "Save"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
