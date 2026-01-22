
import app from "./src/app.js";

console.log("DB PASSWORD:", process.env.DB_PASSWORD);

const port = process.env.PORT ;
app.listen(port, ()=>{
    console.log('server running on port ' + port);
})  