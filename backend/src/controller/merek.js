const connection = require('../databases/connection.js')
const Merek = connection.models.Merek 

const createMerek = async (req, res) => {
    const {name, deskripsi} = req.body
    if(!name || !deskripsi || name.includes(' ')){
        return res.status(401).json({message: "Data invalid"})
    }
    const isExist = await Merek.findOne({
        where: {name}
    })
    if(isExist){
        return res.status(401).json({message: "Merek sudah terdaftar"})
    }
    console.log(isExist)
    try{
        const merek = await Merek.create({
            name, deskripsi
        })
        return res.status(201).json({message: "Merek berhasil dibuat"})
    }catch(error){
        console.log(error)
        return res.status(500).json({message: "Server failed"})
    }
}

module.exports = {
    createMerek
}