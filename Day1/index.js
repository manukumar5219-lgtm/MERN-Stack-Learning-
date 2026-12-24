const http = require("http")
const { MongoClient }= require("mongodb")
 const conn = MongoClient.connect("mongodb://localhost:27017")

 conn.then(()=>{
     console.log("connected");
 })
 .catch((err)=>{
    console.log(err.message);
    process.exit(0)
 })

 const server = http.createServer((req, res)=>{
      const username = "manu@gmail.com"
      const password = "hello@1234"
      
      if(username==="manu@gmail.com"){
       if(password==="hello@1234"){
        res.statusCode = 200
        res.end("Login success")
       }
       else{
        res.statusCode = 401
        res.end("Incorrect password")
       }
      }
      else{
        res.statusCode = 404
        res.end("user is not found")
      }
})
server.listen(8080)