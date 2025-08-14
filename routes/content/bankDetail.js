
const express = require('express');
const router = express.Router();
const BankDetail = require("../../schema/BankDetail")
router.post('/', async (req, res) => {
    const { id, first, second, third, forth, fifth, sixth, seventh } = req.body
    // moment.utc(someDate).tz('America/New_York')
    console.log(req.body)
    try {
        // const content = await BankDetail.create({ first, second, third, forth, fifth, sixth, seventh })
        const content = await servicescontent.findById(id)
        if (content) {
            content.first = first
            content.second = second
            content.third = third
            content.forth = forth
            content.fifth = fifth
            content.sixth = sixth
            content.seventh = seventh
            await content.save()
            return res.status(200).redirect('/admin/home-content?message=servicescontent Content Updated')
        }
        return res.status(200).redirect('/admin/home-content?error=Something Went Wrong')
    } catch (err) {
        console.log("Error Adding New Prayer Time: ", err.message)
        return res.status(200).redirect('/admin/home-content?error=' + err.message)
    }
})

module.exports = router