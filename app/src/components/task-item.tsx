import type { TaskItemType } from "@/types/type";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

const TaskItem = ({ task, id, taskDelete, taskDone }: TaskItemType) => {

    return (
        <Card>
            <CardContent>
                <CardTitle>{task}</CardTitle>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant={"success"} onClick={() => taskDone(id)}>Task Done</Button>
                <Button variant={"destructive"} onClick={() => taskDelete(id)}>Task Delete</Button>
            </CardFooter>
        </Card>
    )
}
export default TaskItem