const moongoose = require("mongoose");
const dbConnection = async() => {
    try{
        await moongoose.connect(process.env.DBURI,{
            ssl:true,
            tlsAllowInvalidCertificates:false
        });
        console.log("Database connection established");
    }
    catch(err){
        console.error(err);
    }
}
module.exports= dbConnection;