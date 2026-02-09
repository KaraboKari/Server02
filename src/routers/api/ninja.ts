import express from "express";
import * as ninjaController from "../../controllers/ninjaController.js"

const router = express.Router()

router.route('/')
    .get(ninjaController.getAllNinjas)
    .post(ninjaController.addNewNinja)
    .put(ninjaController.updateNinja)
    .delete(ninjaController.deleteNinja)

router.route('/:id')
    .get(ninjaController.getNinja)

export default router