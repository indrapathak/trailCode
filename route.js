const express = require('express');
const router = express.Router();
const {fetchUser} = require('./user');

router.get('/user',fetchUser);

module.exports = router;