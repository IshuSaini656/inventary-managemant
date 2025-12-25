import React, { useEffect, useState } from "react";
import AddProduct from "./addProduct";
import { CgProfile } from "react-icons/cg";
import { MdAdd } from "react-icons/md";
import Modal from "react-modal";
import axios from "axios";
import { useProduct } from "../global/Refresh";
import { Link } from "react-router-dom";
import StatusModal from "../global/modal";

function Dashboard() {
  
  const [show, setShow] = useState({ isShow: false, value: "", data: {} });
  const [product, setProduct] = useState([]);
  const { refresh, setRefresh, modal, setModal, username } =
    useProduct();
 
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/product/products");
        setProduct(data.value);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, [refresh]);

  //  delete

  const onDelete = async (value) => {
    const { data } = await axios.delete(
      `http://localhost:5000/api/product/products/${value._id}`
    );
    console.log(data.message);
    setModal({
      open: true,
      title: "Product deleted",
      message: "The product has been successfully removed.",
    });
    setRefresh(!refresh);
  };

  return (
    <div className="h-screen bg-sky-100">
      {/* header */}
      <header className="flex justify-between items-center h-[12vh] bg-black text-white px-8   ">
        <span className="flex gap-4">
          <CgProfile className="text-3xl" />
          <span>{username}</span>
        </span>
        <span className="text-xl">My Inventary</span>
      </header>
      {/* main */}
      <main className="h-[88vh] flex">
        <div className="flex flex-col justify-between py-10 h-full bg-slate-300 w-[20vw] font-semibold border-r-2 border-slate-800">
          <div className="flex flex-col gap-5 items-center">
            <span className="bg-amber-200 inline-block w-full text-center active:text-red-600 active:bg-slate-300 ">
              All Products
            </span>
            <span
              className="flex items-center gap-1 active:text-red-600"
              onClick={() => {
                setShow({ isShow: true, value: "Add", data: {} });
              }}
            >
              Add Product <MdAdd className="text-2xl" />
            </span>
          </div>
          <Link to="/">
            <button className=" bg-red-600 rounded-2xl h-8 w-full">
              Log out
            </button>
          </Link>
        </div>

        <div className=" flex gap-9 flex-wrap justify-center w-[80vw] bg-gray-500 py-2 overflow-y-scroll">
          {product.map((value) => {
            return (
              <div
                key={value._id}
                className="flex flex-col gap-5 justify-center border rounded-lg shadow-md p-3 items-center  bg-white w-[20%] h-64"
              >
                {/* Product Info */}
                <div>
                  <p className="font-bold text-2xl text-transform: capitalize text-center mb-5 text-black-500">
                    {value.category}
                  </p>
                  <h2 className="text-gray-700 text-center py-3">
                    Quatity: {value.quantity}
                  </h2>
                  <p className="text-gray-700 text-center">
                    Price: ₹{value.price}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-5 ">
                  <button
                    onClick={() => {
                      setShow({ isShow: true, value: "Edit", data: value });
                    }}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      onDelete(value);
                    }}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      {/* add Product Popup */}
      <Modal
        isOpen={show.isShow}
        onRequestClose={() => {
          setShow({ ...show, isShow: false });
        }}
        className="relative bg-gray-300 rounded-lg shadow-xl w-full max-w-md p-6 mx-auto mt-20 outline-none border-2 transform transition-all duration-300"
      >
        {show && (
          <AddProduct
            isedit={show}
            closeModal={() => {
              setShow({ ...show, isShow: false });
            }}
          />
        )}
      </Modal>
      <StatusModal
        open={modal.open}
        title={modal.title}
        message={modal.message}
        onClose={() => setModal({ ...modal, open: false })}
      />
    </div>
  );
}

export default Dashboard;
