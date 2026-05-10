const express = require('express')
const router = express.Router()

const {
  getVitals
} = require('../controllers/vitalsController')

router.get('/vitals',getVitals)

module.exports = router