import path from 'path'
import type { Response ,Request ,NextFunction } from 'express'
import fsPromises from 'fs/promises'
import fs from 'fs'
import {v4 as uuid} from 'uuid'
import {format} from 'date-fns'


const __dirname = import.meta.dirname

export const logEvent = async(message:string , fileName:string) => {
    const dateTime = format(new Date ,'yyyyMMdd\tHH:mm:ss')
    const logsDir = path.join(__dirname,"..","logs")
    const logFileDir = path.join(logsDir , fileName)
    const logItem = `${dateTime}\t${uuid()}\t${message}\n`
    try{
        if(!fs.existsSync(logsDir)) console.log("Directory created:" + logsDir)
        await fsPromises.mkdir(logsDir, {recursive:true})
        await fsPromises.appendFile(logFileDir,logItem)
        console.log('Logged to ' + fileName+':'+ logItem.trim())
    }catch(err){console.error(err)}
}
export const logger=(req:Request ,res:Response,next:NextFunction)=>{
    logEvent(`${req.method}\t${req.headers.origin}\t${req.url}`,'reqLog')
    console.log(`${req.method}\t ${req.path}`)
    next()
}