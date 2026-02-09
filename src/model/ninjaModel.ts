import fs from 'fs'
import fsPromises from 'fs/promises'
import path from 'path'

const Data_PATH = path.join(import.meta.dirname , '..' ,'model' ,'ninjas.json')

export interface Ninja{
    id:Number
    name: string
    rank:string
}

export const NinjaModel = {
    read: async(): Promise<Array<Ninja>> => {
        const data = await fsPromises.readFile(Data_PATH , 'utf8')
        return JSON.parse(data).ninjas
    },
    write: async(ninjas: Ninja[]):Promise<void> =>{
        await fsPromises.writeFile(Data_PATH , JSON.stringify({ninjas} , null ,2))
    }
}