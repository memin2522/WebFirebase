const express = require("express");
const router = express.Router();
const testDao = require("../dao/test.dao")

router.get('/', testDao.getAll);
router.get('/:id', testDao.getById);
router.post('/', testDao.create);
router.post('/:id', testDao.set);
router.get('/subsection/:id', testDao.subsection);

module.exports = router;