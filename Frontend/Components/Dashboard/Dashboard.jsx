import React, { useEffect, useState } from "react";
import AddProduct from "./addProduct";
import { CgProfile } from "react-icons/cg";
import axios from "axios";
import { useProduct } from "../global/Custom_hook";
import { Link } from "react-router-dom";
import StatusModal from "../global/modal";
import { motion } from "motion/react";
import { Plus, LogOut, Package, Trash2, Edit } from "lucide-react";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("view"); // view | add
  const [product, setProduct] = useState([]);
  const [editData, setEditData] = useState(null);

  const { refresh, setRefresh, modal, setModal, username } = useProduct();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/product/products"
        );
        setProduct(data.value);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, [refresh]);

  // delete
  const onDelete = async (item) => {
    await axios.delete(
      `http://localhost:5000/api/product/products/${item._id}`
    );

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
      <header className="flex justify-between items-center h-[12vh] bg-gray-800 text-white px-8 border-b-2 shadow-2xl border-gray-600">
        <span className="flex gap-4 font-bold items-center">
          <CgProfile className="text-3xl" />
          <span>{username}</span>
        </span>
        <span className="text-3xl font-extrabold">My Inventary</span>
      </header>

      {/* main */}
      <main className="h-[88vh] flex">
        {/* sidebar */}
        <div className="flex flex-col justify-between items-center py-10 h-full bg-gray-900 w-[20vw] font-semibold border-r-2 border-slate-500">
          <div className="flex flex-col gap-5 items-center">
            <span
              onClick={() => {
                setActiveTab("view");
                setEditData(null);
              }}
              className={`flex justify-center gap-1 items-center w-50 py-3 px-5 rounded-xl cursor-pointer
              ${
                activeTab === "view"
                  ? "bg-blue-600 text-white"
                  : "text-white bg-gray-700"
              }`}
            >
              View all Products <Package size={20} />
            </span>

            <span
              onClick={() => {
                setActiveTab("add");
                setEditData(null);
              }}
              className={`flex justify-center items-center w-50 py-3 px-5 rounded-xl cursor-pointer
              ${
                activeTab === "add"
                  ? "bg-blue-600 text-white"
                  : "text-white bg-gray-700"
              }`}
            >
              Add Product <Plus size={20} />
            </span>
          </div>

          <Link to="/">
            <button className="flex justify-center items-center bg-red-600 text-white rounded-lg h-8 w-40">
              <LogOut size={20} /> Log out
            </button>
          </Link>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-[80vw] bg-gray-900 overflow-y-scroll">
          {/* VIEW PRODUCTS */}
          {activeTab === "view" && (
            <div className="flex gap-9 p-14 flex-wrap">
              {product.map((item) => (
                <motion.div
                  key={item._id}
                  className="bg-gray-800 p-6 h-60 rounded-2xl shadow-xl border border-gray-700 hover:shadow-blue-900/50 transition-shadow duration-300"
                  whileHover={{ scale: 1.03 }}
                >
                  <h3 className="text-2xl font-bold mb-3 text-white truncate">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 mb-1 flex justify-between">
                    <span>Category:</span>
                    <span className="text-gray-300">{item.category}</span>
                  </p>

                  <p className="text-gray-400 mb-1 flex justify-between">
                    <span>Price:</span>
                    <span className="text-green-400">₹{item.price}</span>
                  </p>

                  <div className="text-xl font-semibold mt-3 p-2 bg-gray-900 rounded-lg flex justify-between">
                    <span className="text-blue-400">Quantity:</span>
                    <span className="text-white">{item.quantity}</span>
                  </div>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => {
                        setEditData(item);
                        setActiveTab("edit");
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl"
                    >
                      <Edit size={18} /> Edit
                    </button>

                    <button
                      onClick={() => onDelete(item)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl"
                    >
                      <Trash2 size={18} /> Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* ADD / EDIT PRODUCT */}
          {(activeTab === "add" || activeTab === "edit") && (
            <div className="p-14">
              <AddProduct
                isedit={
                  editData
                    ? { isShow: true, value: "Edit", data: editData }
                    : { isShow: true, value: "Add", data: {} }
                }
                closeModal={() => {
                  setActiveTab("view");
                  setEditData(null);
                }}
              />
            </div>
           )} 
        </div>
      </main>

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
