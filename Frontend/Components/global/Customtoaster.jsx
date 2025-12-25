import { Toaster } from "react-hot-toast";


function Customtoaster() {
  return (
    <Toaster
      position="top-center"
      reverseOrder={true}
      gutter={12}
      toastOptions={{
        duration: 2000,
        style: {
          background: "#0f172a", // slate-900
          color: "#f8fafc", // slate-50
          borderRadius: "12px",
          padding: "14px 16px",
          fontSize: "14px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        },
      }}
    />
  );
}

export default Customtoaster