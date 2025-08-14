const express = require('express');
const router = express.Router();
const PrayerTime = require('../../schema/PrayerTime')
// const moment = require('moment-timezone')

router.post('/', async (req, res) => {
    const { date, sehriEnd, dawn, sunRise, zawwal, fajr, zohr, asr, maghrib, esha, jumma } = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        const prayer = await PrayerTime.create({ date, sehriEnd, dawn, sunRise, zawwal, fajr, zohr, asr, maghrib, esha, jumma })
        res.status(200).json({
            prayer,
            message: "Prayer Time added Successfully."
        })
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        res.status(200).json({ error: err.message })
    }
})

module.exports = router