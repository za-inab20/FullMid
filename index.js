import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import rentModel from "./myModel.js"

const rentApp = new express()

rentApp.use(cors())
rentApp.use(express.json())

rentApp.listen(4500, async () => {
    try{
        console.log("Rent App Running!")
        await mongoose.connect("mongodb+srv://student:student@cluster0.uqhgnwr.mongodb.net/classwork")
        console.log("DB Connected!")
    }catch(err){
        console.log(err)
    }
})

// API to retrieve all rents
rentApp.get("/", async(req, res) => {
    try{
        const myResult = await rentModel.find()
        res.send({rentData: myResult, message: "Data Loaded!"})
    }catch(err){
        console.log(err)
    }
})

// API to insert a new rent
rentApp.post("/add", async(req, res) => {
    try{
        await rentModel.create(req.body)
        res.send("success")
    }catch(err){
        console.log(err)
    }
})

// API to update a rent (id in the url, new values in req.body)
rentApp.put("/update/:id", async(req, res) => {
    try{
        const myResult = await rentModel.findByIdAndUpdate(req.params.id, req.body, {new: true})
        res.send(myResult)
    }catch(err){
        console.log(err)
    }
})

// API to delete a rent (id in the url)
rentApp.delete("/delete/:id", async(req, res) => {
    try{
        await rentModel.findByIdAndDelete(req.params.id)
        res.send(req.params.id)
    }catch(err){
        console.log(err)
    }
})
