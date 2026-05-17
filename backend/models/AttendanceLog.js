const mongoose = require('mongoose');

const AttendanceLogSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    date: { 
        type: String, 
        required: true 
    }, // Stored as "YYYY-MM-DD"
    markedClasses: { 
        type: mongoose.Schema.Types.Mixed, 
        default: {} 
    } // e.g., { "09:00": { status: "present" } }
});

module.exports = mongoose.model('AttendanceLog', AttendanceLogSchema);