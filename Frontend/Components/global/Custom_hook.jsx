import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [refresh, setRefresh] = useState(false);
   const [modal, setModal] = useState({
     open: false,
     title: "",
     message: "",
   });
   const [username , setUsername] = useState("unknown")

  return (
    <ProductContext.Provider value={{ refresh, setRefresh , modal ,setModal , username ,setUsername}}>
      {children}
    </ProductContext.Provider>
  );
};

// Custom hook
export const useProduct = () => useContext(ProductContext);
