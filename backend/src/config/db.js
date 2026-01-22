import dotenv from "dotenv";
dotenv.config();

import pkg from "pg"
const {Pool} = pkg;

export const pool = new Pool({
    user : "rishav",
    host : "127.0.0.1",
    database : "dashboard",
    password : "Loka12pima!",
    port : 5432,
});

