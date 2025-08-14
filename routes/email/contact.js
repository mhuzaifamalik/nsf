const express = require('express')
const router = express.Router();
const sendMail = require('./sendMail')

router.post('/', async (req, res) => {
    try {
        const { firstName, lastName, email,amount,phone, username, message } = req.body
        const formData = req.body
        // return res.json(req.body)
        // return console.log(req.body)
        let tableBody = ''
        Object.keys(formData).forEach(key => {
            // console.log(`${key}: ${formData[key]}`);
            tableBody += `<tr><td style="padding: 5px 15px">${key}</td><td style="padding: 5px 15px">${formData[key]}</td></tr>`
        });
        // return console.log(req.body)
        console.log('hello from contact')
        const emailTable = `<table style="width: 100%; max-width: 500px">
            <thead>
                <tr>
                    <th style="padding: 5px 15px">Field</th>
                    <th style="padding: 5px 15px">Value</th>
                </tr>
            </thead>
            <tbody>${tableBody}</tbody>
        </table>`
        // Send the email
        sendMail('info@gulamaneahlebait.net', 're - Contact Form (Gulaman e Ahlebait)', emailTable).then((success) => {
            if (success) {
                return res.status(200).redirect('/?message=Contact Form Submitted...')
            }
            else {
                console.log('error from mailsend')
                return res.status(200).redirect('/contactus?error=Something went wrong...')
            }
        })
    }
    catch (err) {
        console.log(err)
        return res.status(200).redirect('/contactus?error=Something went wrong...')
    }
})
module.exports = router