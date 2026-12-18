import z from "zod"

export const TaskInputZodSchema = z.object({ task: z.string().min(10, "Task text is too short") })
export const AuthInputZodSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, "Email is required")
        .email("Please enter a valid email"),

    password: z
        .string()
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{10,16}$/,
            "Password must be 10–16 characters and include uppercase, lowercase, a number, and a special character"
        )
        .min(8, "Password must be at least 8 characters")
        .max(100, "Password is too long")
})