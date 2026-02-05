import mongoose from "mongoose"

export const connectDB=async()=>{
    (await mongoose.connect('mongodb+srv://tanayap1:aJsUsFfjE42Fguz8@cluster0.aeoj2bc.mongodb.net/food-del')).then(()=>console.log("DB connected"));
}