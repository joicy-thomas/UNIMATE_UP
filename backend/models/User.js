const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

    attendanceSubjects: [{
        name: String,
        attended: { type: Number, default: 0 },
        total: { type: Number, default: 0 }
    }],

 weeklyTimetable: { 
        type: mongoose.Schema.Types.Mixed, 
        default: {} 
    }


});
module.exports = mongoose.model('User', UserSchema);