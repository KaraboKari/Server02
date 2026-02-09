import type { Request , Response , NextFunction } from "express"
import express from "express"
import path from 'path'

const __dirname = path.join(import.meta.dirname, '..')

console.log(__dirname)

export const router = express.Router()

router.get(/^\/($|index(\.html)?)$/,(req:Request,res:Response)=>{
    res.sendFile('public/views/index.html',{root: __dirname})
})

export default router
