const Customer = require('../models/Customer');
const { spawn } = require('child_process');
const path = require('path');

// @desc    Predict customer churn from ML model and save
// @route   POST /api/predict
// @access  Public
const predictChurn = async (req, res) => {
    const { Age, Tenure, MonthlyCharges, ContractType, InternetService, PaymentMethod } = req.body;

    // Validate inputs
    if (!Age || !Tenure || !MonthlyCharges || !ContractType || !InternetService || !PaymentMethod) {
        res.status(400);
        throw new Error('Please include all fields');
    }

    const inputData = {
        Age: parseInt(Age),
        Tenure: parseInt(Tenure),
        'Monthly Charges': parseFloat(MonthlyCharges),
        'Contract Type': ContractType,
        'Internet Service': InternetService,
        'Payment Method': PaymentMethod
    };

    // Path to the python script
    // Resolve to an absolute path for safety
    const pythonScript = path.resolve(__dirname, '../../ml-model/predict.py');
    const pythonProcess = spawn('python', [pythonScript, JSON.stringify(inputData)]);

    let pythonOutput = '';
    let pythonError = '';

    pythonProcess.stdout.on('data', (data) => {
        pythonOutput += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        pythonError += data.toString();
    });

    pythonProcess.on('close', async (code) => {
        if (code !== 0) {
            console.error("Python script error:", pythonError);
            return res.status(500).json({ message: 'Error running ML model', error: pythonError });
        }

        try {
            const result = JSON.parse(pythonOutput);

            if (result.error) {
                return res.status(500).json({ message: 'ML code returned an error', error: result.error });
            }

            // Save to database
            const customer = await Customer.create({
                Age,
                Tenure,
                MonthlyCharges,
                ContractType,
                InternetService,
                PaymentMethod,
                churnPrediction: result.churnPrediction,
                probabilityScore: result.probabilityScore
            });

            res.status(201).json({
                success: true,
                data: customer
            });
        } catch (error) {
            console.error("Parse Error from Python output:", pythonOutput);
            res.status(500).json({ message: 'Error parsing ML result' });
        }
    });
};

// @desc    Get all customers
// @route   GET /api/customers
// @access  Public
const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: customers.length, data: customers });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a customer record basic (no prediction)
// @route   POST /api/customers
// @access  Public
const createCustomer = async (req, res) => {
    try {
        const customer = await Customer.create(req.body);
        res.status(201).json({ success: true, data: customer });
    } catch (error) {
        res.status(400).json({ message: 'Invalid data' });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/stats
// @access  Public
const getStats = async (req, res) => {
    try {
        const totalCustomers = await Customer.countDocuments();
        const churnedCustomers = await Customer.countDocuments({ churnPrediction: 'Yes' });
        const retainedCustomers = await Customer.countDocuments({ churnPrediction: 'No' });

        const churnRate = totalCustomers === 0 ? 0 : ((churnedCustomers / totalCustomers) * 100).toFixed(2);
        const retentionRate = totalCustomers === 0 ? 0 : ((retainedCustomers / totalCustomers) * 100).toFixed(2);

        // Fetch recent predictions
        const history = await Customer.find().sort({ createdAt: -1 }).limit(10);

        // Count for contract types
        const contracts = await Customer.aggregate([
            { $group: { _id: "$ContractType", count: { $sum: 1 } } }
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalCustomers,
                churnedCustomers,
                retainedCustomers,
                churnRate: parseFloat(churnRate),
                retentionRate: parseFloat(retentionRate),
                history,
                contracts
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    predictChurn,
    getCustomers,
    createCustomer,
    getStats
};
