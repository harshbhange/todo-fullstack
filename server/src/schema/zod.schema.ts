import z from "zod";

export const UserZodSchema = z.object({
    email: z.email(),
    password: z
        .string()
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{10,16}$/,
            "Password must be 10–16 characters and include uppercase, lowercase, a number, and a special character",
        ),
})


export const TaskZodSchema = z.object({
    task: z.string(),
    taskDone: z.boolean().default(false)
})