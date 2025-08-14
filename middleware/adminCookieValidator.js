const jwt = require('jsonwebtoken');
const JWT_SECRET = "GHUL@/m@h|eB@!t";
const User = require("../schema/User")

const cookieAuth = (cookieName) => {
    return async (req, res, next) => {
        try {
            console.log('requesting')
            if (req.originalUrl == "/admin/login") {
                next()
            } else {
                const cookieAuthtoken = req.cookies[cookieName];
                if (cookieAuthtoken) {
                    const tokenUser = jwt.verify(cookieAuthtoken, JWT_SECRET)
                    const dbUser = await User.findById(tokenUser.id)
                    const { _id, firstName, lastName, phone, email, role } = dbUser
                    const user = {
                        id: _id, firstName, lastName, phone, email, role
                    }
                    const authtoken = jwt.sign({ id: _id, email }, JWT_SECRET);
                    res.cookie('authtoken', authtoken)
                    req.user = user
                    console.log('user',user)
                    if (user.role == "admin") {
                        next()
                    } else {
                        return res.redirect('/admin/login')
                    }
                }
                else {
                    return res.redirect('/admin/login')
                }
            }
        }
        catch (err) {
            next()
            console.log(err.message)
        }
    }
}

module.exports = cookieAuth