import type { Request , Response , NextFunction ,ErrorRequestHandler } from "express"
import {logEvent} from './logEvents.middleware.js'

export const errorLogger: ErrorRequestHandler =(err,req,res,next)=>{
    logEvent(`${err.name}\t${err.message}`,'errorLog.txt')
    console.error(`🚩 Error: ${err.stack}`)
    res.status(500).send("Something went wrong ...")
}