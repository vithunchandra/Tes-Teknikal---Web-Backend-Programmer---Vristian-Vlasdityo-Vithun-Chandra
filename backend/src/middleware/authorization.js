const jwt = require('jsonwebtoken')
const connection = require('../databases/connection.js')
const User = connection.models.User

const authorization = async (req, res, next) => {
    const auth = req.headers['authorization'];
    if(!auth){
        return res.status(403).json({message: "Not Authorized"});
    }
    let token = auth.split(' ')[1];
    if(!token){
        return res.status(403).json({message: "Token Invalid"})
    }
    let tokenData = null
    try{
        tokenData = jwt.verify(token, process.env.SECRET_KEY);
    }catch(error){
        console.log(error)
        return res.status(403).json({message: "Invalid JWT Token"});
    }

    const user = await User.findOne({
        where: {
            username: tokenData.username
        }
    });
    if(!user){
        return res.status(404).json({message: "User not found"});
    }
    req.body.user = user;
    next();
};

module.exports = {
    authorization
};