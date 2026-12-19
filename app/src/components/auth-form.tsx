import React from "react"
import { AuthInputZodSchema } from "@/types/zod_type"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import type z from "zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Separator } from "./ui/separator"
import { create_login_API } from "@/api/user.api"
import { useNavigate } from "react-router"
import axios from "axios"

export default function AuthFrom() {
  const form = useForm<z.infer<typeof AuthInputZodSchema>>({
    resolver: zodResolver(AuthInputZodSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })
  const navigate = useNavigate()

  const onSubmit = async (data: z.infer<typeof AuthInputZodSchema>) => {
    try {
      const res = await create_login_API(data)

      if (res.status === 200) {
        form.reset()
        navigate("/")
        return
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message
        form.setError("email", {
          type: "server",
          message,
        })
        form.setError("password", {
          type: "server",
          message,
        })
        // Network error (no response from server)
        if (!error.response) {
          form.setError("root.server", {
            type: "server",
            message:
              "Unable to connect to server. Check your internet connection.",
          })
        }
      } else {
        form.setError("root.server", {
          type: "server",
          message: "An unexpected error occurred.",
        })

        console.error(error)
      }
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto grid w-[90%] grid-cols-1 grid-rows-2"
    >
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <div className="flex flex-col gap-4">
                <FieldLabel className="text-md capitalize">
                  {field.name}
                </FieldLabel>
                <Input
                  {...field}
                  className="flex-1"
                  type="email"
                  placeholder="Email"
                />
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Separator />
      </FieldGroup>
      <FieldGroup>
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <div className="flex flex-col gap-4">
                <FieldLabel className="text-md capitalize">
                  {field.name}
                </FieldLabel>
                <Input
                  {...field}
                  className="flex-1"
                  type="password"
                  placeholder="Password"
                />
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        {form.formState.errors.root?.server && (
          <p className="text-sm text-red-500">
            {form.formState.errors.root.server.message}
          </p>
        )}
        <Separator />
      </FieldGroup>
      <div className="mt-4 flex justify-center">
        <Button type="submit" className={"w-[80%]"}>
          Submit
        </Button>
      </div>
    </form>
  )
}
