const connection = require('../databases/connection.js')
const jwt = require('jsonwebtoken')
const User = connection.models.User

const register = async (req, res) => {
    const {username, password, role} = req.body
    if(!username || !password || !role){
        return res.status(401).json({
            message: "Semua field wajib diisi"
        })
    }
    console.log(User)
    const isExist = await User.findOne({
        where: {
            username: username
        }
    })
    if(isExist){
        return res.status(401).json({message: "Username telah terdaftar"})
    }
    try{
        const newUser = await User.create({
            username,
            password,
            role
        })
        const token = jwt.sign(
            {username: newUser.username}, process.env.SECRET_KEY, {expiresIn: '1d'}
        )
        return res.status(201).json({
            token,
            message: "User berhasil dibuat"
        })

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message: "Server failed"
        })
    }
}

const login = async (req, res) => {
    const {username, password} = req.body
    if(!username || !password){
        return res.status(401).json({
            message: "Semua field wajib diisi"
        })
    }
    const user = await User.findOne({
        where: {
            username: username
        }
    })
    if(!user){
        return res.status(401).json({message: "User tidak ditemukan"})
    }
    if(user.password !== password){
        return res.status(401).json({message: "Password salah"})
    }
    const token = jwt.sign(
        {username: user.username}, process.env.SECRET_KEY, {expiresIn: '1d'}
    )
    return res.status(200).json({
        token
    })
}

module.exports = {
    register, login
}