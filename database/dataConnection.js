import mongoose from "mongoose";

export const dataConnection = () => {
    mongoose
        .connect(process.env.MONGO_URI,{
        dbName: "VEGDELIGHTRESTAURENT"
    })
    .then(() => {
        console.log("connected to database successfully")
    })
        .catch((err)=> {
    console.log(`some error occured while connecting to database! ${err}`);
    }) ;
}

