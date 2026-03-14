import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Loader2 } from 'lucide-react';

const CustomerForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({
        Age: '',
        Tenure: '',
        MonthlyCharges: '',
        ContractType: 'Month-to-month',
        InternetService: 'Fiber optic',
        PaymentMethod: 'Electronic check'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const inputClasses = "mt-1 block w-full rounded-xl border-gray-300 bg-gray-50/50 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm px-4 py-3 transition-colors border outline-none";
    const labelClasses = "block text-sm font-medium text-gray-700 mb-1";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-brand-100 rounded-full blur-3xl opacity-50"></div>

            <h3 className="text-2xl font-bold text-gray-900 mb-6 relative z-10">Customer Profile</h3>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Age */}
                    <div>
                        <label className={labelClasses}>Age</label>
                        <input
                            type="number"
                            name="Age"
                            required
                            min="18"
                            max="120"
                            value={formData.Age}
                            onChange={handleChange}
                            className={inputClasses}
                            placeholder="e.g. 35"
                        />
                    </div>

                    {/* Tenure */}
                    <div>
                        <label className={labelClasses}>Tenure (Months)</label>
                        <input
                            type="number"
                            name="Tenure"
                            required
                            min="0"
                            max="100"
                            value={formData.Tenure}
                            onChange={handleChange}
                            className={inputClasses}
                            placeholder="e.g. 12"
                        />
                    </div>

                    {/* Monthly Charges */}
                    <div>
                        <label className={labelClasses}>Monthly Charges ($)</label>
                        <input
                            type="number"
                            step="0.01"
                            name="MonthlyCharges"
                            required
                            min="0"
                            value={formData.MonthlyCharges}
                            onChange={handleChange}
                            className={inputClasses}
                            placeholder="e.g. 75.50"
                        />
                    </div>

                    {/* Contract Type */}
                    <div>
                        <label className={labelClasses}>Contract</label>
                        <select
                            name="ContractType"
                            value={formData.ContractType}
                            onChange={handleChange}
                            className={inputClasses}
                        >
                            <option value="Month-to-month">Month-to-month</option>
                            <option value="One year">One year</option>
                            <option value="Two year">Two year</option>
                        </select>
                    </div>

                    {/* Internet Service */}
                    <div>
                        <label className={labelClasses}>Internet Service</label>
                        <select
                            name="InternetService"
                            value={formData.InternetService}
                            onChange={handleChange}
                            className={inputClasses}
                        >
                            <option value="DSL">DSL</option>
                            <option value="Fiber optic">Fiber optic</option>
                            <option value="No">No Internet</option>
                        </select>
                    </div>

                    {/* Payment Method */}
                    <div>
                        <label className={labelClasses}>Payment Method</label>
                        <select
                            name="PaymentMethod"
                            value={formData.PaymentMethod}
                            onChange={handleChange}
                            className={inputClasses}
                        >
                            <option value="Electronic check">Electronic check</option>
                            <option value="Mailed check">Mailed check</option>
                            <option value="Bank transfer (automatic)">Bank transfer</option>
                            <option value="Credit card (automatic)">Credit card</option>
                        </select>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all duration-300 disabled:opacity-70 transform hover:-translate-y-0.5"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                                Analyzing Profile...
                            </>
                        ) : (
                            <>
                                Predict Churn Risk
                                <ChevronRight className="ml-2 -mr-1 h-5 w-5" />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default CustomerForm;
