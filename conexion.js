const mysql = require("mysql2");

// Limpiar variables de entorno incompletas
if (process.env.DB_PASS === undefined || process.env.DB_PASS === null) {
  delete process.env.DB_PASS;
}

// Configuración de conexión (puedes usar variables de entorno para mayor seguridad)
const conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "sistema_node"
});

conexion.connect(err => {
  if (err) {
    console.error("Error conectando a MySQL:", err);
  } else {
    console.log("Conectado a MySQL");
  }
});

module.exports = conexion;