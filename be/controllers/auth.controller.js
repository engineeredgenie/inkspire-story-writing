import User from '../models/user.model.js';
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from 'uuid';
import {signAccessToken} from "../services/token.service.js";

export async function signUp(req, res) {
    const {name, email, password} = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            error: {
                message: 'Name, Email and Password are required!'
            }
        })
    }

    const exists = await User.findOne({ email });

    if (exists) {
        return res.status(409).json({error: { message: "Email already in use."}})
    } else {
        const hashedPassword = await bcrypt.hash(password, 10);
        const activationCode = uuidv4();

        await User.create({name, email, password: hashedPassword, activationCode});
        console.log('User created')
        res.status(201).json({success: true})
    }
}

export async function signIn(req, res) {
    const {email, password} = req.body;

    const user = await User.findOne({email});

    if (!user) {
        return res.status(401).json({error: {message: 'Invalid Credentials'}})
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
        return res.status(401).json({error: {message: 'Invalid Credentials'}})
    }

    const token = signAccessToken(user);

    res.json({user: {_id: user._id, name: user.name, email: user.email}, accessToken: token})
}