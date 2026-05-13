import { useEffect, useState } from "react";
import socket from "../../services/socket";

export default function LiveStats() {
    const [data, setData] = useState({
        revenue: 0,
        users: 0,
        transactions: 0,
    });

    useEffect(() => {
        socket.on("dashboard-data", (liveData) => {
            setData(liveData);
        });

        return () => {
            socket.off("dashboard-data");
        };
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <LiveCard 
                title="Live Revenue"
                value={`$${data.revenue.toLocaleString()}`} 
            />

            <LiveCard
                title="Active Users"
                value={data.users}
            />

            <LiveCard
                title="Transactions"
                value={data.transactions}
            />
        </div>
    );
}

function LiveCard({ title, value }) {
    return (
        <div className="bg-slate-800 border border-cyan-500 p-6 rounded-2xl">
            <h3 className="text-slate-400">
                {title}
            </h3>

            <p className="text-3xl font-bold mt-3 text-cyan-400">
                {value}
            </p>
        </div>
    );
}