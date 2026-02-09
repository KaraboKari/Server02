import { NinjaModel  } from "../model/ninjaModel.js";
import type { Ninja } from "../model/ninjaModel.js";
import type { Request , Response } from "express";

export const getAllNinjas = async(req:Request , res: Response) => {
    try{
        const ninjas = await NinjaModel.read()
        res.json(ninjas)
    }catch(err){
        res.status(500).json({message: "Error reading the sacred scrolls."})
    }
    
}

export const getNinja = async(req:Request , res:Response) => {
    try{
        const ninjas = await NinjaModel.read()
        const id = parseInt(req.params.id as string)
        const ninja = ninjas.find(n => n.id === id)

        if(!ninja){
            return res.status(404).json({message: `Ninja ID ${id} not found`})
        }
        res.json(ninja)
    }catch(err){
        console.error("DEBUG ERROR:" , err)
        res.status(500).json({message: 'Failed to recruit new ninja.'})
    }
}

export const addNewNinja = async(req:Request , res:Response) =>{
    try{
        const {name ,rank} = req.body
        if(!name || !rank)return res.status(404).json({message: 'Name and Rank are required!'})
        const ninjas = await NinjaModel.read()
        let lastId: number = 0;
        if(ninjas.length > 0) {
            lastId = ninjas[ninjas.length -1]?.id as number
        }

        const newNinja: Ninja = {
            id: lastId +1,
            name: name,
            rank: rank
        }
        await NinjaModel.write([...ninjas , newNinja])
        res.status(201).json(newNinja)
    }catch(err){
        res.status(500).json({message: 'Failed to recruit new ninja.'})
    }
}

export const updateNinja = async(req: Request ,res:Response) =>{
    try{
        const ninjas = await NinjaModel.read()
        const ninja = ninjas.find(n => n.id === parseInt(req.body.id))

        if(!ninja) return res.status(404).json({message: 'Ninja is not found to update'})
        if(req.body.name) ninja.name = req.body.name
        if(req.body.rank) ninja.rank = req.body.rank

        await NinjaModel.write([...ninjas])
        res.json({message: 'Ninja updated' , ninja})
    }catch(err){
        res.status(500).json({message:'Failed to update.'})
    }
}
export const deleteNinja = async(req:Request ,res:Response) => {
    try{
        const ninjas = await NinjaModel.read()
        const ninja = ninjas.find(n => n.id === parseInt(req.body.id))

        if(!ninja) return res.status(404).json({message: 'Ninja is not found to delete'})
        
        const remainingNinjas = ninjas.filter(n => n.id !== ninja.id)
        await NinjaModel.write([...remainingNinjas])
    }catch(err){
        console.log("DEBUG LOG:",err)
        res.status(500).json({message: "Failed to assasinate the ninja"})
    }
}