const express = require('express')
const router = express.Router()

const {createMerek} = require('../controller/merek.js')

router.post("/createPostMerk", createMerek)

module.exports = router