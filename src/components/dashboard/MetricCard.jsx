export default function MetricCard({ 
    title, 
    value,
    growth,
 }) {
    return (
        <div className="bg-slate-800/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border-slate-700 hover:scale-105 transition-transform">
            <h3 className="text-slate-400 text-sm">{title}</h3>

            <div className="flex justify-between items-end mt-4">
                <p className="text-3xl font-bold">{value}</p>
            </div>
            
            <span className="text-green-400 text-sm">{growth}</span>
        </div>
    );
}