var express=require("express");
var mongoose=require("mongoose");
var cors=require("cors");
const route= require("./Routes/userRoute");
var app=express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api/user",route)

mongoose.connect("mongodb+srv://gujjuboy635_db_user:n2Ub1FuXOnExuk3o@cluster0.mutvedf.mongodb.net/user").then(()=>{
    console.log("DB Connected.")
    app.listen(5000,()=>console.log("Run Successfully"))
})