const express = require("express");
const router = express.Router();
const db = require("../conexion");

router.get("/estudiantes",(req,res)=>{

db.query("SELECT * FROM estudiantes",(err,result)=>{
res.json(result);
});

});

router.post("/estudiantes",(req,res)=>{

const {nombre,apellido,nie,edad} = req.body;

db.query(
"INSERT INTO estudiantes(nombre,apellido,nie,edad) VALUES(?,?,?,?)",
[nombre,apellido,nie,edad]
);

res.json({mensaje:"Guardado"});

});

router.put("/estudiantes/:id",(req,res)=>{

const {nombre,apellido,nie,edad} = req.body;

db.query(
"UPDATE estudiantes SET nombre=?,apellido=?,nie=?,edad=? WHERE id=?",
[nombre,apellido,nie,edad,req.params.id]
);

res.json({mensaje:"Actualizado"});

});

router.delete("/estudiantes/:id",(req,res)=>{

db.query(
"DELETE FROM estudiantes WHERE id=?",
[req.params.id]
);

res.json({mensaje:"Eliminado"});

});

module.exports = router;