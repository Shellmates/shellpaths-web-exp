const express = require('express');

const router = express.Router();

router.get('/flags', (req, res) => {
  res.json({
    status: 'ok',
    flags: ['staff-mode', 'draft-preview' ],
    hint: 'mode=staff'
  });
});

module.exports = router;
