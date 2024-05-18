const mongoose = = require('mongoose')

mongoose.set("strictQuery", true)

const studentSchema = new mongoose.Schema({
    id: {
        type: Number
    },
    lastname: {
        type: String
    },
    firstname: {
        type: String
    },
    email: {
        type: String,
        validate: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    },
    phone: {
        type : String
        validate : /(?:([+]\d{1,4})[-.\s]?)?(?:[(](\d{1,3})[)][-.\s]?)?(\d{1,4})[-.\s]?(\d{1,4})[-.\s]?(\d{1,9})/
    },
    validated: {
        type: String,
        enum : ['in progress', 'validated' , 'rejected']
    },
    admin: {
        type: Boolean
    }
})
module.exports = mongoose.model('Student' , studentSchema)