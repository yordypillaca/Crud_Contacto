const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new sqlite3.Database("./database.db");

// Crear tabla
db.run(`
CREATE TABLE IF NOT EXISTS contactos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    telefono TEXT NOT NULL,
    correo TEXT NOT NULL
)
`);

// Obtener contactos
app.get("/api/contactos", (req, res) => {
    db.all("SELECT * FROM contactos", [], (err, rows) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(rows);
    });
});

// Crear contacto
app.post("/api/contactos", (req, res) => {
    const { nombre, telefono, correo } = req.body;

    db.run(
        "INSERT INTO contactos(nombre, telefono, correo) VALUES(?,?,?)",
        [nombre, telefono, correo],
        function (err) {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                id: this.lastID,
                nombre,
                telefono,
                correo,
            });
        }
    );
});

// Actualizar contacto
app.put("/api/contactos/:id", (req, res) => {
    const { nombre, telefono, correo } = req.body;

    db.run(
        "UPDATE contactos SET nombre = ?, telefono = ?, correo = ? WHERE id = ?",
        [nombre, telefono, correo, req.params.id],
        function (err) {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                updated: this.changes,
                id: req.params.id,
                nombre,
                telefono,
                correo
            });
        }
    );
});

// Eliminar contacto
app.delete("/api/contactos/:id", (req, res) => {
    db.run(
        "DELETE FROM contactos WHERE id = ?",
        req.params.id,
        function (err) {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                deleted: this.changes,
            });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
