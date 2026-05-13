import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import { revenueData } from "../../data/mockData";

export default function RevenueChart() {
    return (
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">Revenue Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                    <XAxis dataKey="name" stroke="#ccc" />
                    <YAxis stroke="#ccc" />
                    <Tooltip />

                    <Line type="monotone" dataKey="revenue" stroke="#38bdf8" strokeWidth={3} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}