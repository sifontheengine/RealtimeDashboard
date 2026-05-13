import {
    LayoutDashboard,
    BarChart3,
    Bell,
    Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ sidebarOpen, closeSidebar }) {
    return (
        <div className={
            `fixed top-0 left-0 z-50
            w-64 h-screen bg-slate-950 border-r 
            border-slate-800 p-6 transition-transform
            duration-300
            
            ${
                sidebarOpen
                ? "translate-x-0"
                : "-translate-x-full"
            }
            
            md:translate-x-0
            `
        }>
            <button onClick={closeSidebar} className="md:hidden absolute top-5 right-5 text-slate-400">
                X
            </button>

            <h1 className="text-2xl font-bold text-cyan-400 mb-10">DataFlow</h1>

            <nav className="space-y-4">
                <NavLink to="/">
                    <SidebarItem icon={<LayoutDashboard size={20} />} text="Dashboard" active />
                </NavLink>
                
                <NavLink to="/analytics">
                    <SidebarItem icon={<BarChart3 size={20} />} text="Analytics" active />
                </NavLink>
                
                <NavLink to="/notifications">
                    <SidebarItem icon={<Bell size={20} />} text="Notifications" active />
                </NavLink>
                
                <NavLink to="/settings">
                    <SidebarItem icon={<Settings size={20} />} text="Settings" active />
                </NavLink>
            </nav>
        </div>
    );
}

function SidebarItem({ icon, text, }) {
    return (
        <div className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-slate-800 text-slate-300">
            {icon}
            <span>{text}</span>
        </div>
    );
}