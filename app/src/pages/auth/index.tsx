import AuthFrom from "@/components/auth-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AuthCard() {
  return (
    <div className="mx-auto flex h-screen max-w-xl items-center justify-center">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-center text-2xl">
            Authentication With Tasks
          </CardTitle>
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
