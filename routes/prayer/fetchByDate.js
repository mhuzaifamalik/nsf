const express = require('express');
const router = express.Router();
const PrayerTime = require('../../schema/PrayerTime')
// const moment = require('moment-timezone')

router.post('/', async (req, res) => {
    const { date } = req.body
    console.log(req.body)
    try {
        const prayer = await PrayerTime.findOne({ date: new Date(date) })
        res.status(200).json({
            prayer,
            message: "Prayer Time fetched Successfully."
        })
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        res.status(200).json({ error: err.message })
    }
})

module.exports = router