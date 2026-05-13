import { activities } from "../../data/mockData";

export default function ActivityFeed() {
    return (
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">Live Activity</h2>

            <ul className="space-y-3">
                {activities.map((item, index) => (
                    <li key={index} className="bg-slate-700 p-3 rounded-lg">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}