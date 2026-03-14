import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, ShieldCheck, Zap } from 'lucide-react';

const Home = () => {
    const features = [
        {
            name: 'Advanced ML Model',
            description: 'Powered by Random Forest algorithms trained on extensive telecom datasets.',
            icon: Zap,
        },
        {
            name: 'Real-time Analytics',
            description: 'Get deep insights into your customer base with our interactive dashboard.',
            icon: BarChart3,
        },
        {
            name: 'Secure & Reliable',
            description: 'Built with industry-standard MERN stack ensuring data privacy and robust performance.',
            icon: ShieldCheck,
        },
    ];

    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full py-20 lg:py-32 text-center rounded-3xl mt-6 relative overflow-hidden bg-white shadow-sm border border-gray-100">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
                    <div className="absolute top-40 -left-40 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-40 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 max-w-4xl mx-auto px-4"
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8">
                        Predict Customer Churn <br />
                        <span className="text-gradient">Before It Happens</span>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 mb-10">
                        Harness the power of Machine Learning to identify at-risk customers,
                        optimize retention strategies, and maximize your revenue potential.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link
                            to="/predict"
                            className="px-8 py-4 border border-transparent text-lg font-medium rounded-full shadow-lg text-white bg-brand-600 hover:bg-brand-700 transition-colors transform hover:-translate-y-1"
                        >
                            Start Predicting
                        </Link>
                        <Link
                            to="/dashboard"
                            className="px-8 py-4 border-2 border-brand-100 text-lg font-medium rounded-full text-brand-700 bg-brand-50 hover:bg-brand-100 transition-colors"
                        >
                            View Dashboard
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="w-full py-20 mt-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-600 mb-6">
                                <feature.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
