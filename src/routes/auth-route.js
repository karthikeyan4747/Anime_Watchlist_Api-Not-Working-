const {Router} = require('express')
const ratelimit = require('express-rate-limit')
const validate= require('../middleware/validate')
const {register,login,registerSchema,loginSchema} = require("../controllers/auth-cont")

const router = Router()

const RateLimiter = ratelimit({
    windowMs:1*60*1000,
    max:10,
    message:{Error:"Only 5 login attempts per minute"}
})

router.post('/register',validate(registerSchema),register)
router.post('/login',validate(loginSchema),login)


module.exports = router

module.exports = RateLimiter