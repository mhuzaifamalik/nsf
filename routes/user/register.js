const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = "GHUL@/m@h|eB@!t";
const User = require('../../schema/User')

router.post('/', async (req, res) => {
    try {
        const { firstName, lastName, phone, email, password } = req.body

        if (firstName && lastName && phone && email && password) {
            const checkUser = await User.findOne({ email })
            if (checkUser) {
                return res.status(409).json({
                    message: "Email Already Registered"
                })
            }
            const salt = await bcrypt.genSalt(10)
            const hashPassword = await bcrypt.hash(password, salt)
            newUser = await User.create({ firstName, lastName, email, password: hashPassword })
            const fetchUser = await User.findOne({ email })
            const { _id } = fetchUser
            const user = {
                id: _id, firstName, lastName, phone, email
            }
            const authtoken = jwt.sign(user, JWT_SECRET);
            return res.status(200).cookie('authtoken',authtoken).json({
                message: 'User Registered Successfully'
            })
            // return res.status(200).cookie('authtoken', authtoken).cookie('minoasrenals', true).redirect("" + '?message=User Logged In Successfully...')
        }
        else {
            console.log(req.body)
            return res.status(422).json({
                message: "Invalid Form Data"
            })
        }
    }
    catch (err) {
        console.log(err.message);
        return res.status(500).json({
            message: err.message
        })
    }
})

module.exports = router