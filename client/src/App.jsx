import React, { useContext } from "react";
import 'quill/dist/quill.snow.css';
import { Toaster } from "react-hot-toast";
import { AppContext } from "./context/AppContext";
import RecruiterLogin from "./components/RecruiterLogin";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  const { showRecruiterLogin } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#fff",
            border: "1px solid #e5e7eb",
            color: "#111827",
            padding: "10px 14px",
            borderRadius: "10px",
          },
        }}
      />

      {showRecruiterLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <RecruiterLogin />
        </div>
      )}

      <AppRoutes />
    </div>
  );
};

export default App;