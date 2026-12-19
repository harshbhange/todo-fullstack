import MainLayout from "./main-layout"
import { Navigate, Outlet } from "react-router"
import { useApi } from "@/hooks/call-api-hooks"
import { get_user_API } from "@/api/user.api"
import type { Get_User_API_RES_TYPE } from "@/types/type"

function AuthLayout() {
  const { data, loading } = useApi<Get_User_API_RES_TYPE>(get_user_API)
  if (loading) {
    return <div>Loading...</div>
  }
  if (!data?.auth) {
    return <Navigate to={"/auth"} />
  }
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  )
}

export default AuthLayout
