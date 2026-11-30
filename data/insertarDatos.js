const database = require('../config/database')

const insertarDatosenBaseDeDatos = async () => {
    try {
        // --- EQUIPO ---
        await database.query(`
            INSERT INTO equipo(nombre, propuesta_valor, descripcion_equipo, email, github)
            VALUES
            ()
            
            `)

            // --- MIEMBROS ---
        await database.query(`
            INSERT INTO miembros(nombre, slug, bio, habilidades, educacion, experiencia_laboral, rol, github, cv_url, nombre_carpeta )
            VALUES
            ('Aitor Barros Arcos', 'aitor-barros', 'hola esta es mi bio', 'estas son mis habilidades', 'esta es mi educacion', 'esta es mi experiencia loaboral', 'Desarrollador Frontend', 'Git', 'CV', 'aitor')
            ()
            ()
            ()
            
            
            `)

        // --- PROYECTOS ---
        await database.query(`
            INSERT INTO proyectos()
            VALUES
            ()
            ()
            ()
            ()
            
            
            `)
    } catch(error){
        console.error('Error al insertar datos', error)
    }
}

insertarDatosenBaseDeDatos()