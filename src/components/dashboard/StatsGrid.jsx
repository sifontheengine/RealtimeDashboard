import MetricCard from "./MetricCard";

export default function StatsGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MetricCard title="Revenue" value="$24,500" growth="+12%" />
            <MetricCard title="Users Online" value="1,204" growth="+8%" />
            <MetricCard title="Transactions" value="532" growth="+21%" />
        </div>
    );
}