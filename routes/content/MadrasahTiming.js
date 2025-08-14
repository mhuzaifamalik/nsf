const express = require('express');
const router = express.Router();
const MadrasahTiming = require("../../schema/MadrasahTiming")
router.post('/', async (req, res) => {
    const { title, schedule, starttime, endtime } = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        const content = await MadrasahTiming.create({ title, schedule, starttime, endtime })
        // const content = await MadrasahTiming.findOne()
        if (content) {
            // content.first = first
            // content.second = second
            // content.third = third
            // await content.save()
            return res.status(200).redirect('/admin/home-content?message=MadrasahTiming Content Updated')
        }
        return res.status(200).redirect('/admin/home-content?error=Something Went Wrong')
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        return res.status(200).redirect('/admin/home-content?error=' + err.message)
    }
})

module.exports = router