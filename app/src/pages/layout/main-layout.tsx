import React, { type ReactNode } from 'react'
import TaskCard from '../task-card'
import TopBar from '@/components/top-bar'

function MainLayout({ children }: { children: ReactNode }) {
    return (
        <div className='flex flex-col gap-8'>
            <TopBar />
            {children}
        </div>
    )
}

export default MainLayout
