const express = require('express');
const router = express.Router();
const HomeBanner = require("../../schema/HomeBanner")
router.post('/', async (req, res) => {
    const { first, second, third, forth } = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        const content = await HomeBanner.findOne()
        if(content){
            content.first = first
            content.second = second
            content.third = third
            content.forth = forth
            await content.save()
            return res.status(200).redirect('/admin/home-content?message=Banner Content Updated')
        }
        return res.status(200).redirect('/admin/home-content?error=Something Went Wrong')
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        return res.status(200).redirect('/admin/home-content?error=' + err.message)
    }
})

module.exports = router