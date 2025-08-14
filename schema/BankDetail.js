const mongoose = require('mongoose');
const { Schema } = mongoose;

const BankDetailSchema = new Schema({
    first: {
        type: String
    },
    second: {
        type: String
    },
    third: {
        type: String
    },
    forth: {
        type: String
    },
    fifth: {
        type: String
    },
    sixth: {
        type: String
    },
    seventh: {
        type: String
    },
}, { timestamps: true });

const BankDetail = mongoose.model('bankdetail', BankDetailSchema)
module.exports = BankDetail;