import { Router } from "express";   

const router = Router()

router.get("/", (req,res) => {
    res.send("Nigga listen ot stats haha nerd")
})

export default router;