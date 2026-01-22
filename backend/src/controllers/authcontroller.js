import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {pool} from "../config/db.js";

export const register = async(req,res) => {
    const {name ,email,password} = req.body;

    if (!password || !email) {
        return res.status(400).json({
        message: "Name, email, and password are required",
        });
    }   

    const hashed = await bcrypt.hash(password,10);

    const user = await pool.query(
        "INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING id,email",
        [name,email,hashed]
    );

    res.json(user.rows[0]);
};

export const login = async(req,res) => {
    const {email, password} = req.body;

    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if (result.rows.length === 0)
        return res.status(401).json({message: "invalid creds"});

    const user = result.rows[0];
    const match = await bcrypt.compare(password,user.password);

    if(!match)
        return res.status(401).json({message : "invalid creds"});

    const token = jwt.sign(
        {id: user.id ,email : user.email},
        process.env.JWT_SECRET,
        {expiresIn:"1h"},
    );

    res.json({token});
};