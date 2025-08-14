const mongoose = require('mongoose');
const { Schema } = mongoose;

// Custom validator function to ensure uniqueness of dates
const validateUniqueDates = (prayerTimes) => {
    // Extracting dates from prayerTimes object
    const dates = Object.values(prayerTimes).map(prayer => prayer.time.getDate());

    // Check if there are any duplicate dates
    const uniqueDates = new Set(dates);
    return uniqueDates.size === Object.keys(prayerTimes).length;
}

const PrayerSchema = new Schema({
    begining: {
        type: Date,
    },
    ending: {
        type: Date,
    },
    azan: {
        type: Date,
    },
    jamaat: {
        type: Date,
        required: true
    },
})
const ZohrPrayerSchema = new Schema({
    begining: {
        type: Date,
    },
    ending: {
        type: Date,
    },
    azan: {
        type: Date,
    },
    jamaat: {
        type: Date,
        required: true
    },
    jumma: {
        type: Boolean,
        required: true,
        default: false
    },
})

const PrayerTimeSchema = new Schema({
    date: {
        type: Date,
        required: true,
        unique: true,
        validate: {
            validator: validateUniqueDates,
            message: 'Prayer Info for this Date Already Exists',
        },
    },
    sehriEnd: {
        type: Date,
    },
    dawn: {
        type: Date,
        required: true
    },
    sunRise: {
        type: Date,
        required: true
    },
    zawwal: {
        type: Date,
        required: true
    },
    fajr: {
        type: PrayerSchema,
        required: true
    },
    zohr: {
        type: ZohrPrayerSchema,
        required: true
    },
    asr: {
        type: PrayerSchema,
        required: true
    },
    maghrib: {
        type: PrayerSchema,
        required: true
    },
    esha: {
        type: PrayerSchema,
        required: true
    },
}, { timestamps: true });

const PrayerTime = mongoose.model('prayertime', PrayerTimeSchema)
module.exports = PrayerTime;