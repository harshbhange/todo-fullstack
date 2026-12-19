import { Avatar } from "./ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { Button } from "./ui/button"
import { get_user_API, logout_API } from "@/api/user.api"
import { useNavigate } from "react-router"
import { useApi } from "@/hooks/call-api-hooks"
import type { Get_User_API_RES_TYPE } from "@/types/type"

export default function UserButton() {
  const navigation = useNavigate()

  const { data } = useApi<Get_User_API_RES_TYPE>(get_user_API)


  const handleLogOut = async () => {
    try {
      await logout_API()
      navigation("/auth")
      return
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <DropdownMenu >
      <DropdownMenuTrigger
        render={
          <Button variant={"ghost"} className="rounded-full p-0 cursor-pointer">
            <Avatar
              size="lg"
              className={"flex flex-row items-center justify-center"}
            >
              <span>As</span>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuGroup>
        <DropdownMenuContent className="w-45">
          <DropdownMenuItem>
            <DropdownMenuLabel className="w-full">
              {data?.user.email}
            </DropdownMenuLabel>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <DropdownMenuLabel onClick={handleLogOut}>
              Log Out
            </DropdownMenuLabel>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenuGroup>
    </DropdownMenu>
  )
}
