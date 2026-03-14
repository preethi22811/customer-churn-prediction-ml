import { useState } from 'react';
import CustomerForm from '../components/CustomerForm';
import PredictionResult from '../components/PredictionResult';
import { predictChurn } from '../services/api';

const Predict = () => {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handlePredict = async (formData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await predictChurn(formData);
            setResult(response.data);
        } catch (err) {
            console.error(err);
            setError(err.message || 'An error occurred during prediction');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setError(null);
    };

    return (
        <div className="max-w-6xl mx-auto w-full">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    Churn Analysis
                </h1>
                <p className="mt-3 text-lg text-gray-500 max-w-2xl mx-auto">
                    Enter customer details below to instantly evaluate their probability of leaving your service.
                </p>
            </div>

            {error && (
                <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-center">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                    <CustomerForm onSubmit={handlePredict} isLoading={loading} />
                </div>

                <div className="lg:col-span-5 h-full min-h-[400px]">
                    {result ? (
                        <PredictionResult result={result} onReset={handleReset} />
                    ) : (
                        <div className="h-full bg-white rounded-2xl border border-gray-100 border-dashed shadow-sm flex flex-col items-center justify-center p-8 text-center text-gray-400">
                            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                                </svg>
                            </div>
                            <p className="text-lg font-medium text-gray-600">Awaiting Data</p>
                            <p className="text-sm mt-2 max-w-xs mx-auto text-gray-400">
                                Submit the form on the left to see the machine learning model's prediction here.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Predict;
