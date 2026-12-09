const express = require('express');
const noticiasRoutes = require('./routes/noticias.routes');
const deportesRoutes = require('./routes/deportes.routes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/noticias', noticiasRoutes);
app.use('/deportes', deportesRoutes);

app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenido a la API de SportZone'
    });
});

app.listen(PORT, () => {
    console.log(`SportZone iniciado en http://localhost:${PORT}`);
});
const db = require('./database/database');