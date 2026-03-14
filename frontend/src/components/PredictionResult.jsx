import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';

const PredictionResult = ({ result, onReset }) => {
    if (!result) return null;

    const isChurn = result.churnPrediction === 'Yes';
    const probPercent = (result.probabilityScore * 100).toFixed(1);

    // Decide colors based on outcome
    const bgGradient = isChurn
        ? "from-red-50 to-orange-50 border-red-200"
        : "from-emerald-50 to-teal-50 border-emerald-200";

    const textClass = isChurn ? "text-red-700" : "text-emerald-700";
    const iconBg = isChurn ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600";
    const Icon = isChurn ? AlertTriangle : CheckCircle2;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className={`rounded-2xl border p-8 shadow-xl bg-gradient-to-br ${bgGradient} relative overflow-hidden h-full flex flex-col justify-center items-center text-center`}
        >
            <div className={`p-4 rounded-full ${iconBg} mb-6 shadow-sm animate-float`}>
                <Icon size={48} />
            </div>

            <h3 className={`text-3xl font-bold mb-2 ${textClass}`}>
                {isChurn ? "High Churn Risk" : "Low Churn Risk"}
            </h3>

            <p className="text-gray-600 mb-8 max-w-sm">
                {isChurn
                    ? "This customer is likely to cancel their subscription. Consider offering a retention incentive."
                    : "This customer is likely to stay. Maintain good service to ensure continued loyalty."}
            </p>

            <div className="bg-white px-6 py-4 rounded-xl shadow-sm border border-white/50 w-full max-w-xs mb-8">
                <p className="text-sm text-gray-500 font-medium mb-1">Probability Score</p>
                <div className="flex items-end justify-center gap-1">
                    <span className={`text-4xl font-extrabold ${textClass}`}>{probPercent}%</span>
                </div>

                {/* Progress bar indicator */}
                <div className="w-full bg-gray-200 rounded-full h-2 mt-4 overflow-hidden">
                    <div
                        className={`h-2 rounded-full ${isChurn ? 'bg-red-500' : 'bg-emerald-500'}`}
                        style={{ width: `${probPercent}%` }}
                    ></div>
                </div>
            </div>

            <button
                onClick={onReset}
                className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
                <RefreshCw size={16} className="mr-2" />
                Analyze Another Customer
            </button>
        </motion.div>
    );
};

export default PredictionResult;
