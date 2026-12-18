import TaskForm from '@/components/task-form'
import TaskItem from '@/components/task-item'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'

export default function TaskCard() {

    const taskDone = (id: string) => {
        console.log(id)
    }
    const taskDelete = (id: string) => { }

    return (
        <main className="container max-w-2xl mx-auto max-h-screen flex justify-center items-center">
            <Card className="w-[90%] mx-auto">
                <CardHeader>
                    <CardTitle className="text-center text-4xl">To do List </CardTitle>
                    <CardDescription className=" text-center">Make task management essay</CardDescription>
                </CardHeader>
                <CardContent>
                    <TaskForm />
                </CardContent>
                <CardFooter className="grid grid-cols-2 gap-4">
                    <TaskItem task="something" id="23wdsd" taskDelete={taskDelete} taskDone={taskDone} />
                    <TaskItem task="something" id="23wdsd" taskDelete={taskDelete} taskDone={taskDone} />
                    <TaskItem task="something" id="23wdsd" taskDelete={taskDelete} taskDone={taskDone} />
                </CardFooter>
            </Card>
        </main>
    )
}
