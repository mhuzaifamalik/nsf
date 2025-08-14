const express = require('express');
const router = express.Router();
const Abouthistory = require("../../schema/Abouthistory")
router.post('/', async (req, res) => {
    const { id, first, second, third, forth } = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        // const content = await Abouthistory.create({ first, second, third, forth })
        const content = await Abouthistory.findById(id)
        if (content) {
            content.first = first
            content.second = second
            content.third = third
            content.forth = forth
            await content.save()
            return res.status(200).redirect('/admin/home-content?message=about Content Updated')
        }
        return res.status(200).redirect('/admin/home-content?error=Something Went Wrong')
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        return res.status(200).redirect('/admin/home-content?error=' + err.message)
    }
})

module.exports = router