CREATE DATABASE IF NOT EXISTS sistema_node;
USE sistema_node;
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) UNIQUE,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    password VARCHAR(255)
);
CREATE TABLE IF NOT EXISTS estudiantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    nie VARCHAR(50),
    edad INT
);

CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'TuPass123';
GRANT ALL PRIVILEGES ON sistema_node.* TO 'app_user'@'localhost';
FLUSH PRIVILEGES;

USE sistema_node;
SELECT * FROM usuarios;

ALTER USER 'root'@'localhost' IDENTIFIED BY '';
FLUSH PRIVILEGES;


CREATE TABLE IF NOT EXISTS libros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  autor VARCHAR(150) NOT NULL,
  isbn VARCHAR(20) UNIQUE,
  año INT,
  precio DECIMAL(8,2),
  cantidad INT,
  editorial VARCHAR(150),
  genero VARCHAR(100),
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


USE sistema_node;
SELECT * FROM libros;