const mongoose = require('mongoose')
const mongoDbUri = `mongodb+srv://codemarkcodes:HtX4hlaC7Km7veVF@cluster0.yjip6vs.mongodb.net/ahlebait`

const connectionWithDb = () => {
    mongoose.connect(mongoDbUri).then(err => {
        console.log('Connected to mongodb')
    })
}
module.exports = connectionWithDb