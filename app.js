const http = require('http');

const servidor = http.createServer((req, res) => {
    res.write("Servidor Node funcionando");
    res.end();
});

servidor.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});