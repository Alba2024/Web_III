const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {

    const { nombre, descripcion } = req.body;

    const sql = `
        INSERT INTO categorias(nombre, descripcion)
        VALUES (?, ?)
    `;

    db.query(sql, [nombre, descripcion], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: "Categoría creada",
            id: result.insertId
        });
    });

});

router.get("/", (req, res) => {

    const sql = "SELECT * FROM categorias";

    db.query(sql, (err, rows) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(rows);
    });

});

router.get("/:id", (req, res) => {

    const { id } = req.params;

    const sqlCategoria =
        "SELECT * FROM categorias WHERE id = ?";

    db.query(sqlCategoria, [id], (err, categoria) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (categoria.length === 0) {
            return res.status(404).json({
                mensaje: "Categoría no encontrada"
            });
        }

        const sqlProductos =
            "SELECT * FROM productos WHERE categoria_id = ?";

        db.query(sqlProductos, [id], (err, productos) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                categoria: categoria[0],
                productos
            });

        });

    });

});

router.patch("/:id", (req, res) => {

    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const sql = `
        UPDATE categorias
        SET nombre = ?, descripcion = ?
        WHERE id = ?
    `;

    db.query(sql,
        [nombre, descripcion, id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensaje: "Categoría actualizada"
            });
        }
    );

});

router.delete("/:id", (req, res) => {

    const { id } = req.params;

    const sql =
        "DELETE FROM categorias WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: "Categoría eliminada junto con sus productos"
        });

    });

});

module.exports = router;