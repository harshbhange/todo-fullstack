import React from 'react'
import { AuthInputZodSchema } from '@/types/zod_type'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import type z from 'zod'
import { Field, FieldError, FieldGroup, FieldLabel } from './ui/field'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Separator } from './ui/separator'

export default function AuthFrom() {

    const form = useForm<z.infer<typeof AuthInputZodSchema>>({
        resolver: zodResolver(AuthInputZodSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })

    const onSubmit = (data: z.infer<typeof AuthInputZodSchema>) => {
        try {

            return
        } catch (error) {

        }
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className='grid grid-rows-2 grid-cols-1 w-[90%] mx-auto'>
            <FieldGroup>
                <Controller name="email" control={form.control} render={({ field, fieldState }) => (
                    <Field>
                        <div className="flex flex-col gap-4">
                            <FieldLabel className='capitalize text-md'>
                                {field.name}
                            </FieldLabel>
                            <Input {...field} className="flex-1 " placeholder="Email" />
                        </div>
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>

                )} />
                <Separator />
            </FieldGroup>
            <FieldGroup>
                <Controller name="password" control={form.control} render={({ field, fieldState }) => (
                    <Field>
                        <div className="flex flex-col gap-4">
                            <FieldLabel className='capitalize text-md'>
                                {field.name}
                            </FieldLabel>
                            <Input {...field} className="flex-1 " placeholder="Password" />
                        </div>
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>

                )} />
                <Separator />

            </FieldGroup>
            <div className='flex justify-center mt-4'>
                <Button type='submit' className={"w-[80%] "}>Submit</Button>
            </div>
        </form>
    )
}
