import type { Response, Request } from "express"
import { UserZodSchema } from "../schema/zod.schema"
import { User } from "../models/user.model";
import hashPassword from "../lib/hashPass.lib";
import comparePass from "../lib/comparePass.lib";
import generateToke from "../lib/generateToken";


export const createUser = async (req: Request, res: Response) => {

    const result = UserZodSchema.safeParse(req.body)
    if (!result.success) {
        return res.status(400).json({
            message: "Validation failed",
            errors: result.error.format(),
        });
    }
    try {
        const exUser = await User.findOne({
            email: result.data.email
        })
        if (exUser) {
            const isUserAuth = await comparePass({ pass: result.data.password, hashPass: exUser.password })
            if (isUserAuth) {

                const token = generateToke({ id: exUser._id, email: exUser.email })
                res.cookie('access_token', token, {
                    httpOnly: true,
                    maxAge: 1000 * 60 * 60 * 24 * 7,
                });
                return res.status(200).json({ message: "User Logged In", user: { _id: exUser._id, email: exUser.email } })
            }
            return res.status(401).json({ message: "Password or Email Not Match" })

        } else {
            const hashPass = await hashPassword(result.data.password)
            if (!hashPass) {
                return res.status(500).json({ message: "Unable to Generate Hash Pleas Try After Some Time)" })
            }
            const user = await User.create({
                email: result.data.email,
                password: hashPass
            })
            const token = generateToke({ id: user._id, email: user.email })
            res.cookie('access_token', token, {
                httpOnly: true,
                maxAge: 1000 * 60 * 60 * 24 * 7,
                secure: true,
                sameSite: "none",
            });
            return res.status(200).json({ message: "User Created", user: { _id: user._id, email: user.email } })

        }
    } catch (error: any) {
        console.error(error);

        // Duplicate email
        if (error?.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        // Unexpected error
        return res.status(500).json({
            message: "Internal server error",
        });

    }
}

export const logout = async (req: Request, res: Response) => {
    try {
        const token = req.cookies?.access_token;
        if (!token) {
            return res.status(401).json({ message: "Unauthenticated User" })
        }
        res.clearCookie('access_token', {
            httpOnly: true,
            sameSite: 'none',
            path: '/',
        });

        return res.status(200).json({
            success: true,
            message: 'Logged out successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error during logout',
        });
    }
}
export const getUser = async (req: Request, res: Response) => {
    const userId = req.user.id
    try {
        const user = await User.findOne({
            _id: userId
        })
        if (!user) {
            return res.status(404).json({ message: "User Not found", auth: false })
        }
        return res.status(200).json({
            message: "User Found",
            user: {
                _id: user._id,
                email: user.email,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            },
            auth: true
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Internal server error",
        });
    }

}