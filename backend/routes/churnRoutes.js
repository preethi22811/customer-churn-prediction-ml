const express = require('express');
const router = express.Router();
const {
    predictChurn,
    getCustomers,
    createCustomer,
    getStats
} = require('../controllers/churnController');

router.route('/predict').post(predictChurn);
router.route('/customers').get(getCustomers).post(createCustomer);
router.route('/stats').get(getStats);

module.exports = router;
