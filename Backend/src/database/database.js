const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'sportzone.db'));

db.pragma('foreign_keys = ON');

db.exec(`
    CREATE TABLE IF NOT EXISTS deportes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL UNIQUE,
        descripcion TEXT,
        categoria TEXT,
        imagen TEXT,
        activo INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS noticias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        contenido TEXT,
        deporte_id INTEGER NOT NULL,
        autor TEXT,
        fuente TEXT,
        fecha_publicacion TEXT,
        imagen TEXT,
        enlace TEXT,
        destacado INTEGER DEFAULT 0,
        valoracion REAL DEFAULT 0,
        FOREIGN KEY (deporte_id) REFERENCES deportes(id)
    );
`);

const deportes = [
    ['Fútbol', 'Noticias del mundo del fútbol', 'Equipo', 'img/futbol.jpg'],
    ['Fórmula 1', 'Noticias de Fórmula 1', 'Motor', 'img/f1.jpg'],
    ['MotoGP', 'Noticias del mundial de motociclismo', 'Motor', 'img/motogp.jpg'],
    ['UFC', 'Noticias de artes marciales mixtas', 'Combate', 'img/ufc.jpg']
];

const noticias = [
    ['Fútbol', 'Barcelona 2-1 City: Raphinha da el liderato en Champions', 'Equipo', 'img/futbol.jpg'],
    ['Fórmula 1', 'Verstappen gana en Abu Dhabi y cierra la temporada 2026', 'Motor', 'img/f1.jpg'],
    ['MotoGP', 'Marc Márquez se despide en Valencia; Bezzecchi campeón', 'Motor', 'img/motogp.jpg'],
    ['UFC', 'UFC 335: Oliveira defiende el BMF ante Diego Lopes', 'Combate', 'img/ufc.jpg']
];

const insertarDeporte = db.prepare(`
    INSERT OR IGNORE INTO deportes (nombre, descripcion, categoria, imagen)
    VALUES (?, ?, ?, ?)
`);

deportes.forEach(deporte => insertarDeporte.run(deporte));

console.log('Base de datos SportZone preparada');

module.exports = db;
