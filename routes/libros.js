const express = require("express");
const router = express.Router();
const db = require("../conexion");

router.get("/libros", (req, res) => {
  db.query("SELECT * FROM libros", (err, result) => {
    if (err) {
      console.error("Error al obtener libros:", err);
      res.json([]);
    } else {
      res.json(result);
    }
  });
});

router.post("/libros", (req, res) => {
  const { titulo, autor, isbn, año, precio, cantidad, editorial, genero } = req.body;

  if (!titulo || !autor || !isbn || !año || !precio || !cantidad || !editorial || !genero) {
    res.json({ mensaje: "Todos los campos son obligatorios" });
    return;
  }

  db.query(
    "INSERT INTO libros(titulo, autor, isbn, año, precio, cantidad, editorial, genero) VALUES(?, ?, ?, ?, ?, ?, ?, ?)",
    [titulo, autor, isbn, año, precio, cantidad, editorial, genero],
    (err, result) => {
      if (err) {
        console.error("Error al insertar libro:", err);
        res.json({ mensaje: "Error al guardar libro" });
      } else {
        res.json({ mensaje: "Libro guardado" });
      }
    }
  );
});

router.put("/libros/:id", (req, res) => {
  const { titulo, autor, isbn, año, precio, cantidad, editorial, genero } = req.body;

  db.query(
    "UPDATE libros SET titulo=?, autor=?, isbn=?, año=?, precio=?, cantidad=?, editorial=?, genero=? WHERE id=?",
    [titulo, autor, isbn, año, precio, cantidad, editorial, genero, req.params.id],
    (err, result) => {
      if (err) {
        console.error("Error al actualizar libro:", err);
        res.json({ mensaje: "Error al actualizar libro" });
      } else {
        res.json({ mensaje: "Libro actualizado" });
      }
    }
  );
});

router.delete("/libros/:id", (req, res) => {
  db.query(
    "DELETE FROM libros WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        console.error("Error al eliminar libro:", err);
        res.json({ mensaje: "Error al eliminar libro" });
      } else {
        res.json({ mensaje: "Libro eliminado" });
      }
    }
  );
});

router.get("/libros/buscar", (req, res) => {
  const query = req.query.q;
  if (!query) {
    res.json([]);
    return;
  }

  db.query(
    "SELECT * FROM libros WHERE titulo LIKE ? OR autor LIKE ? OR isbn LIKE ? OR editorial LIKE ? OR genero LIKE ?",
    [`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`],
    (err, result) => {
      if (err) {
        console.error("Error en búsqueda:", err);
        res.json([]);
      } else {
        res.json(result);
      }
    }
  );
});

module.exports = router;
