import AuthFrom from '@/components/auth-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'

export default function AuthCard() {
    return (
        <div className='max-w-xl  mx-auto h-screen  flex justify-center items-center'>

            <Card className='w-full'>
                <CardHeader>
                    <CardTitle className='text-2xl text-center'>Authentication With Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardContent>
                        <AuthFrom />
                    </CardContent>
                </CardContent>
            </Card>
        </div>
    )
}
