const express = require('express');
const path = require('path');
const PORT = process.env.PORT || 8800;
const app = express();
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('/healthz', (_req, res) => res.status(200).json({ ok: true, status: 'starting', seed: 'VBL-48ACDE' }));
app.listen(PORT, '0.0.0.0', () => console.log('vbl-blue-team placeholder listening on', PORT));
