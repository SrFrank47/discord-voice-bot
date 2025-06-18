// Archivo para mantener el bot activo en servicios gratuitos
// Algunos servicios como Replit requieren un servidor web básico

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({
        status: 'Bot activo',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

app.listen(port, () => {
    console.log(`🌐 Servidor web activo en puerto ${port}`);
});

module.exports = app;
