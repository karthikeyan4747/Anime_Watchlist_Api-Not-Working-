const jwt = require('jsonwebtoken')

const auth = (req, res, next) => {
    const token = req.headers['authorisation']?.split(' ')[1]

    if (!token) {
        res.status(401).json({ Message: "No Token Provided" })
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET)
        req.user = decoded
        next()
    } catch {
        return res.status(403).json({ Message: "Invalid or Expired Token" })
    }

}

module.exports = auth