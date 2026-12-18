import jwt from "jsonwebtoken"
const generateToke = (data: any) => {
    const jwt_S_key = process.env.JWT_S_KEY
    if (!jwt_S_key) {
        throw new Error("Env File Not Found")
    }
    const token = jwt.sign(data, jwt_S_key)
    return token
}
export default generateToke