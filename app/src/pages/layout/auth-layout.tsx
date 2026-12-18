import React from 'react'
import MainLayout from './main-layout'
import { Navigate, Outlet } from 'react-router'

function AuthLayout() {
    const auth = true

    return (<MainLayout>
        <Outlet />
    </MainLayout>)
    // return <Navigate to={"/auth"} />
}

export default AuthLayout
