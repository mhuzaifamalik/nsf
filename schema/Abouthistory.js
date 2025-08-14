const mongoose = require('mongoose');
const { Schema } = mongoose;

const AbouthistorySchema = new Schema({
    first:{
        type: String
    },
    second:{
        type: String
    },
    third:{
        type: String
    },
    forth:{
        type: String
    },
}, { timestamps: true });

const Abouthistory = mongoose.model('abouthistory', AbouthistorySchema)
module.exports = Abouthistory;