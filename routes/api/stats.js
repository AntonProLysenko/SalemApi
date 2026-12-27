const express = require('express')
const router = express.Router()
const statCtrl = require('../../controllers/api/stats')
const ensureLoggedIn = require('../../config/ensureLoggedIn')

// router.post('/stats', statCtrl.updateStats)
router.get('/read', ensureLoggedIn, statCtrl.indexStats)
router.put('/new', statCtrl.addStat)
router.put('/adm', statCtrl.removeStat)
router.get('/cron', statCtrl.wakeUp)
module.exports = router
