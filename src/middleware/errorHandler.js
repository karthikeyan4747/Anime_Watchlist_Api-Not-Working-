const errorHandler = (req,res,next,err) => {
    console.error(err.message)
    res.json({Message:err.message})
    
}

module.exports = errorHandler