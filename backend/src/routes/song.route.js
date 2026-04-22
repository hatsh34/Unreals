import { Router } from "express";

const router = Router();

router.get("/", (req,res) => {
    res.send("LIsten to SOngs router hah")
})

export default router;