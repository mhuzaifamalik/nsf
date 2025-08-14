const mongoose = require('mongoose');
const { Schema } = mongoose;

const HomeBannerSchema = new Schema({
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

const HomeBanner = mongoose.model('homebanner', HomeBannerSchema)
module.exports = HomeBanner;