import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";

export default function App() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-900 text-white">

        <Sidebar
          sidebarOpen={sidebarOpen}
          closeSidebar={() =>
            setSidebarOpen(false)
          }
        />

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() =>
              setSidebarOpen(false)
            }
          />
        )}

        <main className="flex-1 p-6 md:ml-64">

          <Navbar
            toggleSidebar={() =>
              setSidebarOpen(!sidebarOpen)
            }
          />

          <Routes>
            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/analytics"
              element={<Analytics />}
            />

            <Route
              path="/notifications"
              element={<Notifications />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />
          </Routes>

        </main>
      </div>
    </BrowserRouter>
  );
}