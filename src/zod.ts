import { z } from "zod";
import express from "express";

const app = express()

//Define schema for profile update

const userProfileSchema = z.object({
    name : z.string().min(1,{message : "Name cannot be Empty"}),
    age : z.number().min(18,{message : "Age must be at least 18"}).optional(),
    email : z.string().email({message : "Invalid Email"}),
})

// type FinalUserSchema = {
//     name : string,
//     age?: number,
//     email : string
// }
type FinalUserSchema = z.infer<typeof userProfileSchema>

//Middleware to validate request body
app.use(express.json())

app.put("/user", (req, res) => {
    const { success } = userProfileSchema.safeParse(req.body)
    const updateBody : FinalUserSchema = req.body; // how to assign a type to updatebody?
    if(!success){
        res.status(411).json({ "message" : "Invalid request body"});
        return 
    }
    //update database here
    res.json({
        message : "User updated"
    })
});

app.listen(3000, () => {
    console.log("Server started on port 3000")
})
