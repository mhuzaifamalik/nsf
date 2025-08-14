const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = "GHUL@/m@h|eB@!t";
const User = require('../../schema/User');

router.post('/', async (req, res) => {
    try {
        const { email, password } = req.body
        const checkUser = await User.findOne({ email })
        if (checkUser) {
            const passwordCompare = await bcrypt.compare(password, checkUser.password);
            if (passwordCompare) {
                const { _id, email, role} = checkUser
                const user = {
                    id: _id, email
                }
                const authtoken = jwt.sign(user, JWT_SECRET);
                console.log(authtoken)
                if(role == 'admin'){
                    return res.status(200).cookie('authtoken', authtoken).redirect("/admin" + '?message=User Logged In Successfully...')
                }
                return res.status(200).cookie('authtoken', authtoken).redirect("/" + '?message=User Logged In Successfully...')
            }
            else {
                console.log("Invalid Password")
                return res.status(422).redirect("/admin/login" + '?error="Invalid Credentials')
            }
        }
        else {
            console.log("Invalid Email")
            return res.redirect("/admin/login?error=Invalid Credentials")
        }
    }
    catch (err) {
        console.log(err.message);
        return res.redirect("/admin/login?error=" + err.message)
    }
})

module.exports = router