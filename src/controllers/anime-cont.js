const { z, object } = require('zod')
const watchlist = []

const animeSchema = z.object({
    title: z.string().min(1),
    genre: z.string().min(1),
    episodes: z.number().min(1),
    status: z.enum(['watching', 'completed', 'dropped', 'plantowatch'])
})

const getwatchlist = (req, res, next) => {
    try {
        const { title, genre, episodes, status, sort, order } = req.query
        const page = req.query.page || 1
        const limit = req.query.limit || 5

        let result = watchlist.filter(a => a.userid === req.user.userid)

        if (genre) {
            result = result.filter(a => a.genre.toLowerCase() === genre.toLowerCase())
        }

        if (title) {
            result = result.filter(a => a.title.toLowerCase() === title.toLowerCase())
        }

        if (episodes) {
            result = result.filter(a => a.episodes.toLowerCase() === episodes.toLowerCase())
        }

        if (status) {
            result = result.filter(a => a.status.toLowerCase() === status.toLowerCase())
        }

        if (sort) {
            result = [...result].sort((a, b) => {
                if (order === 'desc') {
                    return b[sort] > a[sort] ? 1 : -1
                }
                return a[sort] > b[sort] ? 1 : -1
            })
        }

        const total = result.length
        const startIndex = (page - 1) * limit
        const data = result.slice(startIndex, startIndex + limit)
        res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data })
    } catch (err) {
        next(err)
    }
}


const addanime = (req, res, next) => {
    try {
        const anime = {
            id: watchlist.length + 1,
            userid: req.users.userid,
            ...req.body,
            created_at: new Date().toISOString()
        }
        watchlist.push(anime)
        return res.json(anime)
    } catch (err) {
        next(err)
    }
}


const updateanime = (req, res, next) => {
    try {
        const anime = watchlist.find(a => a.id === Number(req.params.id) && a.userid === req.user.userid)
        if (!anime) {
            return res.status(400).json({ Message: "Anime not found" })
        }
        Object.assign(anime, req.body)
        res.json(anime)
    } catch (err) {
        next(err)
    }
}

const deleteanime = (req, res, next) => {
    try {
        const result = watchlist.findIndex(a => a.id === Number(req.params.id) && a.userid === req.user.userid)
        if (result === -1) {
            return res.status(400).json({ Meessage: "Anime not found" })
        }
        watchlist.splice(result, 1)
        res.status(204).send()
    } catch (err) {
        next(err)
    }
}

module.exports = { getwatchlist, addanime, updateanime, deleteanime, animeSchema }