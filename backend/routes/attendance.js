// routes/attendance.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const User = require('../models/User');
const AttendanceLog = require('../models/AttendanceLog');

// --- SUBJECTS ROUTES (Already exist) ---
router.get('/attendance/subjects', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('attendanceSubjects');
        res.json(user.attendanceSubjects);
    } catch (err) { res.status(500).send('Server Error'); }
});

router.post('/attendance/subjects', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        // This logic assumes the frontend sends an array of subject names
        const newSubjects = req.body.map(name => {
            const existing = user.attendanceSubjects.find(s => s.name === name);
            return existing || { name: name, attended: 0, total: 0 };
        });
        user.attendanceSubjects = newSubjects;
        await user.save();
        res.json(user.attendanceSubjects);
    } catch (err) { console.error(err.message); res.status(500).send('Server Error'); }
});


// --- TIMETABLE ROUTES (ADD THIS BLOCK) ---
router.get('/timetable', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('weeklyTimetable');
        // Ensure we send back an object, even if it's empty
        res.json(user.weeklyTimetable || {});
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.post('/timetable', auth, async (req, res) => {
    const newTimetable = req.body;
    try {
        // Find the user and update only the weeklyTimetable field
        await User.findByIdAndUpdate(req.user.id, { weeklyTimetable: newTimetable });
        res.json({ msg: 'Timetable updated successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// --- ATTENDANCE LOGIC ROUTES (Already exist) ---
router.get('/attendance/log/today', auth, async (req, res) => { /* ... your existing code ... */ });
router.post('/attendance/mark', auth, async (req, res) => { /* ... your existing code ... */ });


module.exports = router;