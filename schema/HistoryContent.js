const mongoose = require('mongoose');
const { Schema } = mongoose;

const HistoryContentSchema = new Schema({
    first:{
        type: String
    },
    second:{
        type: String
    },
}, { timestamps: true });

const HistoryContent = mongoose.model('historycontent', HistoryContentSchema)
module.exports = HistoryContent;