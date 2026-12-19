import { Route, Routes } from "react-router"
import TaskCard from "./pages/task-card"
import AuthLayout from "./pages/layout/auth-layout"
import AuthCard from "./pages/auth"
import { useApi } from "./hooks/call-api-hooks"
import { health_Api } from "./lib/axios"

export default function App() {
  const { error } = useApi(health_Api)
  if (error) {
    return <div>db did`nt connect</div>
  }
  return (
    <>
      <Routes>
        <Route path="/auth" element={<AuthCard />} />
        <Route element={<AuthLayout />}>
          <Route path="/" element={<TaskCard />} />
        </Route>
      </Routes>
    </>
  )
}
