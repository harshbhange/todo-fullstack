import React from 'react'
import { Route, Routes } from 'react-router'
import TaskCard from './pages/task-card'
import AuthLayout from './pages/layout/auth-layout'
import AuthCard from './pages/auth'

export default function App() {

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
