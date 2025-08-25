import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const ACCESS_TTL = '43200m';

export function signAccessToken(user) {
    return jwt.sign(
    { sub: user._id.toString(), email: user.email, name: user.name},
    process.env.JWT_SECRET,
        {expiresIn: ACCESS_TTL});
}