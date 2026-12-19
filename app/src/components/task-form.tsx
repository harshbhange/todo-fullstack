import { TaskInputZodSchema } from "@/types/zod_type"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import type z from "zod"
import { Field, FieldError, FieldGroup } from "./ui/field"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { add_task_API } from "@/api/task.api"

export default function TaskForm({ refetch }: { refetch: () => void }) {
  const form = useForm<z.infer<typeof TaskInputZodSchema>>({
    resolver: zodResolver(TaskInputZodSchema),
    defaultValues: {
      task: "",
    },
  })

  const onSubmit = async (data: z.infer<typeof TaskInputZodSchema>) => {
    try {
      await add_task_API(data)
      form.reset()
      refetch()
      return
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="task"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <div className="flex flex-row items-center">
                <Input
                  {...field}
                  className="flex-1"
                  placeholder="Enter Task..."
                />
                <Button variant={"outline"} type="submit">
                  Add Task
                </Button>
              </div>
              {fieldState.invalid && (
                <FieldError
                  className="text-center"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      </FieldGroup>
    </form>
  )
}
