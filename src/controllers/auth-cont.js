const jwt = require('jsonwebtoken')
const { z } = require('zod')
const bcrypt = require('bcrypt')

const users = []

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})


const register = async (req, res, next) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ Message: "Email and Password Required" })
        }

        const Exisitng = users.find(u => u.email === email)
        if (Exisitng) {
            return res.status(400).json({ Message: "User Already Exists" })
        }

        const hashedPass = await bcrypt.hash(password, 10)

        const user = {
            userid: users.length + 1,
            email,
            password: hashedPass
        }
        users.push(user)
        res.status(201).json({ Message: "User Created" })
    } catch (err) {
        next(err)
    }
}


const login = async (req, res, next) => {
    try{
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ Message: "Email and Password Required" })
    }

    const user = users.find(u => u.email === email)
    if(!user){
        return res.status(400).json({Message:"Invalid Email"})
    }

    const isMatch = bcrypt.compare(u.password,password)
    if(!isMatch){
        return res.status(400).json({Message:"Invalid Password"})
    }

    const token = jwt.sign({UserId: user.id,Email:user.email,password:user.password},process.env.SECRET,{expiresIn:'1h'})

    res.json({Message:"Logged In",token})
    }catch(err){
        next(err)
    }
}

module.exports = { register, login, registerSchema, loginSchema }