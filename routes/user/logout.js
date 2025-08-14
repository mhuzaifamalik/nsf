const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const url = req.query.url
        res.clearCookie('authtoken')
        if(url){
            return res.status(200).redirect(`${url}?message=User Logged Out..`)
        }else{
            return res.status(200).redirect(`/?message=User Logged Out..`)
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