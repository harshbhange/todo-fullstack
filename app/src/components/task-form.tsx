import { TaskInputZodSchema } from '@/types/zod_type'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import type z from 'zod'
import { Field, FieldError, FieldGroup } from './ui/field'
import { Input } from './ui/input'
import { Button } from './ui/button'

export default function TaskForm() {
    const form = useForm<z.infer<typeof TaskInputZodSchema>>({
        resolver: zodResolver(TaskInputZodSchema),
        defaultValues: {
            task: ''
        }
    })

    const onSubmit = (data: z.infer<typeof TaskInputZodSchema>) => {
        try {

            return
        } catch (error) {

        }
    }


    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
                <Controller name="task" control={form.control} render={({ field, fieldState }) => (
                    <Field>
                        <div className="flex flex-row items-center">
                            <Input {...field} className="flex-1 " placeholder="Enter Task..." />
                            <Button variant={'outline'} type="submit">Add Task</Button>
                        </div>
                        {fieldState.invalid && (
                            <FieldError className="text-center" errors={[fieldState.error]} />
                        )}
                    </Field>

                )} />
            </FieldGroup>
        </form>
    )
}
