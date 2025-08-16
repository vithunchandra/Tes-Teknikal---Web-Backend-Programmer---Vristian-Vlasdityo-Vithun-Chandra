const express = require('express')
const router = express.Router()

const {getSummary} = require('../controller/summary.js')

router.get("/summaryProducts", getSummary)

module.exports = router