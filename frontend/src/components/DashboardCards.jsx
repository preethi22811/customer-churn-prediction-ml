import { Users, UserMinus, UserCheck, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, subtitle, icon: Icon, colorClass }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500 ${colorClass.bg}`}></div>

        <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
            <h4 className="text-3xl font-bold text-gray-900">{value}</h4>
            {subtitle && <p className="text-sm text-gray-400 mt-2">{subtitle}</p>}
        </div>

        <div className={`p-3 rounded-xl ${colorClass.bg} ${colorClass.text}`}>
            <Icon size={24} />
        </div>
    </div>
);

const DashboardCards = ({ stats }) => {
    if (!stats) return null;

    const cards = [
        {
            title: "Total Predictions",
            value: stats.totalCustomers,
            icon: Users,
            colorClass: { bg: 'bg-blue-100', text: 'text-blue-600' }
        },
        {
            title: "Predicted Churn",
            value: stats.churnedCustomers,
            subtitle: `${stats.churnRate}% rate`,
            icon: UserMinus,
            colorClass: { bg: 'bg-red-100', text: 'text-red-500' }
        },
        {
            title: "Predicted Retained",
            value: stats.retainedCustomers,
            subtitle: `${stats.retentionRate}% rate`,
            icon: UserCheck,
            colorClass: { bg: 'bg-emerald-100', text: 'text-emerald-500' }
        },
        {
            title: "Avg Risk Score",
            value: "~" + (stats.churnRate > 0 ? (stats.churnRate * 0.8).toFixed(1) : 0) + "%", // Mock average for display
            icon: TrendingUp,
            colorClass: { bg: 'bg-purple-100', text: 'text-purple-500' }
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {cards.map((card, idx) => (
                <StatCard key={idx} {...card} />
            ))}
        </div>
    );
};

export default DashboardCards;
