const express = require('express');
const PrayerTime = require('../../schema/PrayerTime');
const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { date } = req.body
        const targetDate = new Date(date)

        const utcTodayDate = new Date(targetDate.getTime());

        const startOfToday = new Date(utcTodayDate);
        startOfToday.setUTCHours(0, 0, 0, 0);
        const endOfToday = new Date(utcTodayDate);
        endOfToday.setUTCHours(23, 59, 59, 999);


        const prayerTime = await PrayerTime.findOne({
            date: {
                $gte: startOfToday,
                $lte: endOfToday
            }
        })
        if (prayerTime) {
            return res.status(200).json({
                message: "Prayer Fetched Successfully!",
                prayerTime
            })
        }
        res.status(404).json({
            error: "Prayer not Found!"
        })
    } catch (err) {
        console.log(err.message)
        res.status(500).json({ message: err.message })
    }

})

module.exports = router