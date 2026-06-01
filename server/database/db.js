import mongoose , {connect} from "mongoose";

export const ConnectDB =  () => {
    mongoose.connect(process.env.MONGO_URI ,{
        dbName:"MERN_STACK_LIBRARY_MANAGEMENT_SYSTEM",
        
    }).then(() => {
        console.log("DataBase connected successfully")
    }).catch((err) => {
        console.log("Error Connecting to the Database");
        
    })
}