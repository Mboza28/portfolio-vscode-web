const mysql = require('mysql2')

const conexionBaseDeDatos = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'',
    database:'',
}).promise()

module.exports = conexionBaseDeDatos

// --- TABLAS ---

const creacionTablasBaseDeDatos = async () => {
    try{
        await conexionBaseDeDatos.query(`
            CREATE TABLE IF NOT EXIST equipo (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                propuesta_valor VARCHAR(255),
                descripcion_equipo TEXT,
                email VARCHAR(100),
                github VARCHAR(255)
            )    
        `)

        await conexionBaseDeDatos.query(`
            CREATE TABLE IF NOT EXIST miembros (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                slug VARCHAR(255),
                bio TEXT,
                habilidades TEXT,
                educacion TEXT,
                experiencia_laboral TEXT,
                rol VARCHAR(100),
                github VARCHAR(255),
                cv_url VARCHAR(255),
                nombre_carpeta VARCHAR(100)
            )    
        `)

        await conexionBaseDeDatos.query(`
            CREATE TABLE IF NOT EXIST proyectos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                miembro_id INT NOT NULL,
                nombre VARCHAR(150) NOT NULL,
                tecnologias_utilizadas VARCHAR(255),
                descipcion_proyecto TEXT,
                FOREIGN KEY (miembro_id) REFERENCES miembros(id) ON DELETE CASCADE
            )    
        `)

    } catch (error){
    console.error('Error al crear las tablas', error)
    }
} 

creacionTablasBaseDeDatos();

