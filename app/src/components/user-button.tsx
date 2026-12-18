import React from 'react'
import { Avatar } from './ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from './ui/dropdown-menu'
import { Button } from './ui/button'

export default function UserButton() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={
                <Button variant={'ghost'} className="rounded-full p-0">
                    <Avatar size='lg' className={"flex  flex-row justify-center items-center"}>
                        <span>
                            As
                        </span>
                    </Avatar>
                </Button>
            } />
            <DropdownMenuGroup>
                <DropdownMenuContent>
                    <DropdownMenuItem>
                        <DropdownMenuLabel>Log Out</DropdownMenuLabel>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenuGroup>
        </DropdownMenu >
    )
}
