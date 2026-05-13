import StatsGrid from "../components/dashboard/StatsGrid";
import RevenueChart from "../components/dashboard/RevenueChart";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import CryptoPrices from "../components/dashboard/CryptoPrices";
import LiveStats from "../components/dashboard/LiveStats";

export default function Dashboard() {
    return (
        <>
            <StatsGrid />

            <LiveStats />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <div className="lg:col-span-2">
                    <RevenueChart />
                </div>

                <ActivityFeed />
            </div>

            <div className="mt-6">
                <CryptoPrices />
            </div>
        </>
    );
}