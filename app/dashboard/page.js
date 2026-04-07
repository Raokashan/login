"use client";

import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const logout = () => {
    document.cookie = "token=; Max-Age=0";
    router.push("/login");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-80 text-center space-y-4">
        
        <h1 className="text-2xl text-gray-600 font-bold">Dashboard</h1>
        
        <p className="text-gray-600">Welcome, you are logged in ✅</p>

        <button
          onClick={logout}
          className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </div>
  );
}