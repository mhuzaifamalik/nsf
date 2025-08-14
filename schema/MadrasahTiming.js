const mongoose = require('mongoose');
const { Schema } = mongoose;

const MadrasahTimingSchema = new Schema({
    title: {
        type: String
    },
    schedule: {
        type: String
    },
    starttime: {
        type: String
    },
    endtime: {
        type: String
    },

}, { timestamps: true });

const MadrasahTiming = mongoose.model('madrasahTiming', MadrasahTimingSchema)
module.exports = MadrasahTiming;