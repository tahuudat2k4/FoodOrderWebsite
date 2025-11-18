import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://dat16032004:datbao1632004@cluster0.zr3dqya.mongodb.net/FoodOrderWebsite').then(()=>console.log("DB Connected"));
}