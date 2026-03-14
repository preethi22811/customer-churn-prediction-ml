const mongoose = require('mongoose');

const customerSchema = mongoose.Schema(
    {
        Age: {
            type: Number,
            required: true,
        },
        Tenure: {
            type: Number,
            required: true,
        },
        MonthlyCharges: {
            type: Number,
            required: true,
        },
        ContractType: {
            type: String,
            required: true,
        },
        InternetService: {
            type: String,
            required: true,
        },
        PaymentMethod: {
            type: String,
            required: true,
        },
        churnPrediction: {
            type: String,
            default: null
        },
        probabilityScore: {
            type: Number,
            default: null
        }
    },
    {
        timestamps: true,
    }
);

const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;
