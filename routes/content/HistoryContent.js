const express = require('express');
const router = express.Router();
const HistoryContent = require("../../schema/HistoryContent")
router.post('/', async (req, res) => {
    const { first, second } = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        // const content = await HistoryContent.create({first, second})
        const content = await HistoryContent.findOne()
        if(content){
            content.first = first
            content.second = second
            await content.save()
            return res.status(200).redirect('/admin/home-content?message=history Content Updated')
        }
        return res.status(200).redirect('/admin/home-content?error=Something Went Wrong')
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        return res.status(200).redirect('/admin/home-content?error=' + err.message)
    }
})

module.exports = router