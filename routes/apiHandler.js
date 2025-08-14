const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '../public/uploads/resources');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Image upload route
router.post('/upload-image', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No image file uploaded.' });
    }
    res.status(200).json({ filename: req.file.filename });
});

// prayer times
router.use('/prayertime/new', require('./prayer/addPrayerTime'))
router.use('/prayertime/update', require('./prayer/updatePrayerTime'))
router.use('/prayertime/fetchperday', require('./prayer/fetchPayerTImesPerDay'))
router.use('/prayertime/fetchbydate', require('./prayer/fetchByDate'))

// user
router.use('/user/register', require('./user/register'))
router.use('/user/login', require('./user/login'))
router.use('/user/logout', require('./user/logout'))

// contact form
router.use('/contact', require('./email/contact'))

// home-banner ///
router.use('/content/home/banner/update', require('./content/homeBanner'))
// home-content ///
router.use('/content/home/history/update', require('./content/HistoryContent'))
// aboutheading
router.use('/content/home/about/update', require('./content/abouthistory'))
// jumma-content
router.use('/content/home/jummacontent/update', require('./content/jummahhistory'))
//thursdayjummah
router.use('/content/home/thursdayjummah/update', require('./content/ThursdayJummahInfo'))
//servicescontent
router.use('/content/home/bankdetail/update', require('./content/bankDetail'))
// madrsa
router.use('/content/home/mardsa/update', require('./content/MadrasahTiming'))



module.exports = router