const mongoose = require('mongoose');
const { Schema } = mongoose;

const ThursdayJummahInfoSchema = new Schema({
    first:{
        type: String
    },
    second:{
        type: String
    },
    third:{
        type: String
    },
}, { timestamps: true });

const ThursdayJummahInfo = mongoose.model('thursdayjummahinfo', ThursdayJummahInfoSchema)
module.exports = ThursdayJummahInfo;