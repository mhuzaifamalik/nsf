const express = require('express');
const router = express.Router();
const Jummahistory = require("../../schema/Jummahistory")
router.post('/', async (req, res) => {
    const { first, second, third, forth, five, six, seven } = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        // const content = await jummahistory.create({ first, second, third, forth, five, six, seven })
        const content = await Jummahistory.findOne()
        if (content) {
            content.first = first
            content.second = second
            content.third = third
            content.forth = forth
            content.five = five
            content.six = six
            content.seven = seven

            await content.save()
            return res.status(200).redirect('/admin/home-content?message=content Content Updated')
        }
        return res.status(200).redirect('/admin/home-content?error=Something Went Wrong')
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        return res.status(200).redirect('/admin/home-content?error=' + err.message)
    }
})

module.exports = router