const express = require("express");
const router = express.Router();
const db = require("../conexion");

router.post("/login",(req,res)=>{

const {usuario,password} = req.body;

db.query(
"SELECT * FROM usuarios WHERE usuario=? AND password=?",
[usuario,password],
(err,result)=>{

if(err){
console.error("Error en login:", err);
res.json({status:"error"});
}else if(result.length>0){
res.json({status:"ok"});
}else{
res.json({status:"error"});
}

});

});

router.post("/registro",(req,res)=>{
  console.log("/api/registro called", req.body);

  const {usuario,nombre,apellido,password} = req.body;

  if(!usuario || !nombre || !apellido || !password || password.length < 6){
    res.json({mensaje:"Datos inválidos o contraseña demasiado corta"});
    return;
  }

  // Verificar si usuario ya existe
  db.query("SELECT * FROM usuarios WHERE usuario=?", [usuario], (err, result)=>{
    if(err){
      console.error("Error en consulta:", err);
      res.json({mensaje:"Error al registrar usuario"});
      return;
    }
    if(result.length > 0){
      res.json({mensaje:"Usuario ya existe"});
      return;
    }

    // Insertar
    db.query(
      "INSERT INTO usuarios(usuario,nombre,apellido,password) VALUES(?,?,?,?)",
      [usuario,nombre,apellido,password],
      (err2,result2)=>{
        if(err2){
          console.error("Error en insert:", err2);
          res.json({mensaje:"Error al registrar usuario"});
        }else{
          res.json({mensaje:"Usuario registrado"});
        }
      }
    );
  });

});

module.exports = router;