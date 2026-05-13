import { Menu, Search, Bell } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar({ toggleSidebar }){
    const [time, setTime] = useState("");

    const [showSearch, setShowSearch] = useState(false);

    const [showNotifications, setShowNotifications] =useState(false);

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();

            setTime(
                now.toLocaleTimeString()
            );
        };

        updateTime();

        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex justify-between items-center mb-8 relative z-50">
            <button onClick={toggleSidebar} className="md:hidden bg-slate-800 p-3 rounded-xl">
                <Menu size={22} />
            </button>

            <div>
                <h2 className="text-3xl font-bold">Dashboard</h2>
                <p className="text-slate-400 mt-1">Welcome back, Admin</p>
            </div>

            <p className="text-cyan-400 text-sm mt-1">Live Time: {time}</p>

            

            <div className="flex items-center gap-4">
                <div className="relative">
                    <button onClick={() => setShowSearch(!showSearch)} className="bg-slate-800 p-3 rounded-xl">
                        <Search size={20} />
                    </button>

                    {showSearch && (
                        <div className="absolute right-0 mt-3 w-72 bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-2xl">
                            <input type="text" placeholder="Search dashboard..." className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none" />

                            <div className="mt-4 space-y-2 text-sm text-slate-400">
                                <p>Recent Searches</p>
                            </div>

                            <div className="bg-slate-700 p-2 rounded-lg">
                                Bitcoin trends
                            </div>
                        </div>
                    )}
                </div>
                
                {/* <div className="bg-slate-800 p-3 rounded-xl">
                    <Search size={20} />
                </div> */}

                {/* <div className="bg-slate-800 p-3 rounded-xl relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </div> */}

                <div className="relative">
                    <button onClick={() => 
                        setShowNotifications(!showNotifications)
                    } className="bg-slate-800 p-3 rounded-xl relative">
                        <Bell size={20} />

                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 mt-3 w-80 bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-2xl z-50">
                            <h3 className="font-bold mb-4">
                                Notifications
                            </h3>

                            <div className="space-y-3">
                                <div className="bg-slate-700 p-3 rounded-xl">
                                    🚀 Revenue increased by 12%
                                </div>

                                <div className="bg-slate-700 p-3 rounded-xl">
                                   📈 Bitcoin crossed $60k
                                </div>

                                <div className="bg-slate-700 p-3 rounded-xl">
                                   🔔 New user registered
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                
                <img src="https://i.pravatar.cc/40" alt="avatar" className="w-10 h-10 rounded-full" />
            </div>
        </div>
    );
}