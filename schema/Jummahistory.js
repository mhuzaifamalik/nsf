const mongoose = require('mongoose');
const { Schema } = mongoose;

const JummahistorySchema = new Schema({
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
    five:{
        type: String
    },
    six:{
        type: String
    },
    seven:{
        type: String
    }
}, { timestamps: true });

const Jummahistory = mongoose.model('jummahistory', JummahistorySchema)
module.exports = Jummahistory;