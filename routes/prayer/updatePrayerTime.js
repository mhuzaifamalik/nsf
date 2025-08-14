const express = require('express');
const router = express.Router();
const PrayerTime = require('../../schema/PrayerTime')
// const moment = require('moment-timezone')

router.post('/', async (req, res) => {
    try {
    const { id, date, sehriEnd, dawn, sunRise, zawwal, fajr, zohr, asr, maghrib, esha, jumma } = req.body
        const prayer = await PrayerTime.findById(id)
        prayer.date = date
        prayer.sehriEnd = sehriEnd
        prayer.dawn = dawn
        prayer.sunRise = sunRise
        prayer.zawwal = zawwal
        prayer.fajr = fajr
        prayer.zohr = zohr
        prayer.asr = asr
        prayer.maghrib = maghrib
        prayer.esha = esha
        prayer.jumma = jumma
        await prayer.save()
        res.status(200).json({
            prayer,
            message: "Prayer Time Updated Successfully."
        })
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        res.status(200).json({ error: err.message })
    }
})

module.exports = router