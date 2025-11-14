const jwt = require('jsonwebtoken')
const index = require('../errors/index')

const authenticationMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith('Bearer ')){
            throw new index.Unauthorized('No token provided')
        }
    const token = authHeader.split(' ')[1]
    

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        // console.log(decoded);
        const {id, username} = decoded
        req.user = {id, username}
        next()
    } catch (error) {
        throw new index.Unauthorized('Not authorized to access this route')
    }
    
}
module.exports = authenticationMiddleware