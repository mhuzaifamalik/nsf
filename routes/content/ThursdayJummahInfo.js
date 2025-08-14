const express = require('express');
const router = express.Router();
const Thursdayjummahinfo = require("../../schema/ThursdayJummahInfo")
router.post('/', async (req, res) => {
    const { first, second, third} = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        //   const content = await Thursdayjummahinfo.create({ first, second, third })
        const content = await Thursdayjummahinfo.findOne()
        if(content){
            content.first = first
            content.second = second
            content.third = third
            await content.save()
            return res.status(200).redirect('/admin/home-content?message=thursdayjummahinfo Content Updated')
        }
        return res.status(200).redirect('/admin/home-content?error=Something Went Wrong')
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        return res.status(200).redirect('/admin/home-content?error=' + err.message)
    }
})

module.exports = router