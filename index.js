// ...existing code...
const express = require("express");
const path = require('path')
const app = express();
const connectionWithDb = require('./db');
const cookieAuth = require('./middleware/adminCookieValidator')
const cookieParser = require('cookie-parser')
const HomeBanner = require("./schema/HomeBanner");
const HistoryContent = require("./schema/HistoryContent");
const Abouthistory = require("./schema/Abouthistory");
const Jummahistory = require("./schema/Jummahistory");
const Thursdayjummahinfo = require("./schema/ThursdayJummahInfo")
const BankDetail = require("./schema/BankDetail")
const madrasahTiming = require("./schema/MadrasahTiming")
const Event = require("./schema/youtube");
require('dotenv').config()


// set the view engine to ejs
app.set('view engine', 'ejs');
app.set('views', path.resolve('./public'))


app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname + '/public'));
// Error handling middleware

const formatTime = (time) => {
    let hours = Number(time.split(":")[0]) < 12 ? Number(time.split(":")[0]) : Number(time.split(":")[0]) % 12
    let minutes = Number(time.split(":")[1]) < 10 ? `0${Number(time.split(":")[1])}` : Number(time.split(":")[1])
    let daylight = Number(hours) < 12 ? 'AM' : 'PM'
    return `${hours}:${minutes}${daylight}`
}

connectionWithDb();
const PORT = process.env.PORT || 8000;


app.get('/', async (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    const bannerContent = await HomeBanner.findOne()
    const historyBanner = await HistoryContent.findOne()
    const abouthistory = await Abouthistory.find()
    const jummahistory = await Jummahistory.findOne()
    const thursdayjummahinfo = await Thursdayjummahinfo.findOne()
    const bankDetails = await BankDetail.find()
    const MadrasahTimings = await madrasahTiming.find()
    res.render(`index`, { error, message, bannerContent, historyBanner, abouthistory, jummahistory, thursdayjummahinfo, bankDetails, MadrasahTimings, formatTime })
})
app.get('/aboutus', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`aboutus`, { error, message })
})
app.get('/activities', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`activities`, { error, message })
})
app.get('/askanalim', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`askanalim`, { error, message })
})
app.get('/books', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`books`, { error, message })
})
app.get('/community-service', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`community-service`, { error, message })
})
app.get('/contactus', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`contactus`, { message, error })
})
app.get('/detailing', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`detailing`, { error, message })
})
app.get('/funeral-service', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`funeral-service`, { error, message })
})
app.get('/gallery', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`gallery`, { error, message })
})
app.get('/khidmatesadaatkiraam', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`khidmatesadaatkiraam`,{error,message})
})
app.get('/literature', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`literature`, { error, message })
})
app.get('/madrasah', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`madrasah`, { error, message })
})
app.get('/marriage', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`marriage`, { error, message })
})
app.get('/mediayoutube', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`mediayoutube`, { error, message })
})
app.get('/prayerstime', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`prayerstime`, { error, message })
})
app.get('/quran', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`quran`, { error, message })
})
app.get('/shahaadah', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`shahaadah`, { error, message })
})
app.get('/prayer-time-form', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`prayer-time-form`, { error, message })
})
app.get('/rabi-un-noor-1442', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`rabi-un-noor-1442`, { error, message })
})
app.get('/rabi-un-noor-1443', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`rabi-un-noor-1443`, { error, message })
})
app.get('/rabi-un-noor-1444', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`rabi-un-noor-1444`, { error, message })
})
app.get('/eid-ul-adha', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`Eid-ul-adha`, { error, message })
})

app.get('/khatme-qadriya', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`khatme-Qadriya`, { error, message })
})
app.get('/eid-ul-fitr', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`Eid-Ul-Fitr`, { error, message })
})
app.get('/rabi-un-noor-1445', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`rabi-un-noor-1445`, { error, message })
})
app.get('/ramadhan-kareem-1440', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`ramadhan-kareem-1440`, { error, message })
})
app.get('/muharramulharaam1445', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`muharramulharaam1445`, { error, message })
})

app.get('/admin/login', (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`admin/login`, { error, message })
})
app.get('/admin', cookieAuth('authtoken'), (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`admin/index`, { error, message })
})
app.get('/admin/home-content', cookieAuth('authtoken'), async (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    const bannerContent = await HomeBanner.findOne()
    const historyBanner = await HistoryContent.findOne()
    const abouthistory = await Abouthistory.find()
    const jummahistory = await Jummahistory.findOne()
    const thursdayjummahinfo = await Thursdayjummahinfo.findOne()
    const bankDetails = await BankDetail.find()
    const MadrasahTimings = await madrasahTiming.find()
    res.render(`admin/home-content`, {
        error, message, bannerContent, historyBanner, abouthistory, jummahistory, thursdayjummahinfo, bankDetails
        , MadrasahTimings
    })
})
app.get('/admin/prayer-time-form', cookieAuth('authtoken'), (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`admin/prayer-time-form`, { error, message })
})
app.get('/admin/about-content', cookieAuth('authtoken'), (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`admin/about-content`, { error, message })
})
// router.get('/youtube', async (req, res) => {
//   try {
//     const events = await Event.find().sort({ createdAt: -1 });
//     res.json(events);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });
app.get('/admin/youtube', cookieAuth('authtoken'), (req, res) => {
    var error = req.query.error;
    var message = req.query.message;
    res.render(`admin/youtube`, { error, message })
})

app.use('/api', require('./routes/apiHandler'))
app.use('/api/youtube', require('./routes/routesyoutube'))

app.listen(PORT, () => {
    console.log(`App is Live on: http://localhost:${PORT}`)
})