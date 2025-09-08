import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import { useDealsStore } from "./store/useDealsStore";
import DealsPage from "./pages/DealsPage";

export default function App() {
  const fetchDeals = useDealsStore((s) => s.fetchDeals);
  const darkMode = useDealsStore((s) => s.darkMode);

  useEffect(() => {
    fetchDeals();
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      root.style.backgroundColor = "#1f2937"; // Tailwind gray-800
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#f9fafb"; // Tailwind gray-50
    }
  }, [darkMode]);


  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <nav className="bg-white dark:bg-gray-900 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link
                to="/deals"
                className="font-bold text-lg text-gray-800 dark:text-white"
              >
                Vobb — Atlas
              </Link>
              <Link
                to="/deals"
                className="text-gray-600 dark:text-gray-300 hover:underline"
              >
                Deals
              </Link>
              <Link
                to="/settings"
                className="text-gray-600 dark:text-gray-300 hover:underline"
              >
                Settings
              </Link>
              <Link
                to="/profile"
                className="text-gray-600 dark:text-gray-300 hover:underline"
              >
                Profile
              </Link>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<DealsPage />} />
            <Route path="/deals" element={<DealsPage />} />
            {/* <Route path="/settings" element={<SettingsPage />} />
            <Route path="/profile" element={<ProfilePage />} /> */}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
