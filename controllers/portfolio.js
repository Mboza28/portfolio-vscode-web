const database = require('../config/database')

const obtenerDatosMiembroBaseDeDatos = async(req,res) => {
    const slug = req.params.slug

    try{
        const[resultados] = await database.query('SELECT * FROM miembros WHERE slug = ?', [slug])
        
        if(resultados.length === 0){
            return res.status(404).send('No encontrado')
        }

        const miembro = resultados[0]

        res.render(`${miembro.nombre_carpeta}/bio_${miembro.nombre_carpeta}`, { member: miembro });


    } catch (error) {
        console.error('Error al obtener datos de los miembros', error)
    }
}

const obtenerCvBaseDeDatos = async(req,res) => {
    const slug = req.params.slug

    try{
        const[resultados] = await database.query('SELECT * FROM miembros WHERE slug = ?', [slug])
        
        if(resultados.length === 0){
            return res.status(404).send('No encontrado')
        }

        const miembro = resultados[0]

        res.render(`${miembro.nombre_carpeta}/cv_${miembro.nombre_carpeta}`, { member: miembro });


    } catch (error) {
        console.error('Error al obtener datos del cv', error)
    }
}

const obtenerProyectosBaseDeDatos = async(req,res) => {
    const slug = req.params.slug

    try{
        const[miembros] = await database.query('SELECT * FROM miembros WHERE slug = ?', [slug])
        
        if(miembros.length === 0){
            return res.status(404).send('Usuario no encontrado')
        }

        const miembro = miembros[0]

        const [proyectos] = await database.query('SELECT * FROM miembros WHERE miembro_id = ?', [miembro_id])

        miembro.proyectos = proyectos

        res.render(`${miembro.nombre_carpeta}/proyectos_${miembro.nombre_carpeta}`, { member: miembro });


    } catch (error) {
        console.error('Error al obtener datos de los proyectos', error)
    }
}

module.exports = {
    obtenerDatosMiembroBaseDeDatos,
    obtenerCvBaseDeDatos,
    obtenerProyectosBaseDeDatos
}