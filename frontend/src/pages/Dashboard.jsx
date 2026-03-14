import { useState, useEffect } from 'react';
import { getStats } from '../services/api';
import DashboardCards from '../components/DashboardCards';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { Loader2 } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await getStats();
                setStats(res.data);
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <Loader2 className="animate-spin text-brand-500" size={48} />
            </div>
        );
    }

    if (!stats) {
        return <div className="text-center py-20. text-gray-500">Failed to load analytics data.</div>;
    }

    // Chart Data preparation
    const pieData = {
        labels: ['Retained', 'Churned'],
        datasets: [
            {
                data: [stats.retainedCustomers, stats.churnedCustomers],
                backgroundColor: ['#10b981', '#ef4444'],
                hoverBackgroundColor: ['#059669', '#dc2626'],
                borderWidth: 0,
            },
        ],
    };

    const barData = {
        labels: stats.contracts?.map(c => c._id) || ['Month-to-month', 'One year', 'Two year'],
        datasets: [
            {
                label: 'Customers by Contract Type',
                data: stats.contracts?.map(c => c.count) || [0, 0, 0],
                backgroundColor: '#3b82f6',
                borderRadius: 6,
            },
        ],
    };

    return (
        <div className="w-full">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Analytics Overview</h1>
                <p className="text-gray-500 mt-2">Real-time statistics from the prediction engine</p>
            </div>

            <DashboardCards stats={stats} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Pie Chart */}
                <div className="bg-white p-6 justify-center items-center flex flex-col rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6 w-full">Customer Retention vs Churn</h3>
                    <div className="w-full max-w-[300px] flex-grow">
                        {stats.totalCustomers > 0 ? (
                            <Pie data={pieData} options={{ plugins: { legend: { position: 'bottom' } } }} />
                        ) : (
                            <p className="text-gray-400 text-center py-20">Not enough data to graph.</p>
                        )}
                    </div>
                </div>

                {/* Bar Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6">Contract Distribution</h3>
                    <div className="flex-grow w-full flex items-center justify-center min-h-[300px]">
                        {stats.totalCustomers > 0 ? (
                            <Bar
                                data={barData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: { y: { beginAtZero: true, grid: { display: false } }, x: { grid: { display: false } } }
                                }}
                            />
                        ) : (
                            <p className="text-gray-400 text-center">Not enough data to graph.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* History Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800">Recent Predictions Dashboard</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Features</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Score</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {!stats.history || stats.history.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-500">
                                        No predictions found. Go to Predict page to generate some.
                                    </td>
                                </tr>
                            ) : (
                                stats.history.map((record, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(record.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            Age {record.Age}, {record.Tenure}mo
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            ${record.MonthlyCharges}/m, {record.ContractType}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${record.churnPrediction === 'Yes' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                                                }`}>
                                                {record.churnPrediction === 'Yes' ? 'Churn Risk' : 'Retained'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {(record.probabilityScore * 100).toFixed(1)}%
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
