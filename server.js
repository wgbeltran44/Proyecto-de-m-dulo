const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const usuarios = require("./routes/usuarios");
const libros = require("./routes/libros");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("./routes/public"));

app.use("/api",usuarios);
app.use("/api",libros);

app.listen(3000,()=>{
console.log("Servidor en http://localhost:3000");
});