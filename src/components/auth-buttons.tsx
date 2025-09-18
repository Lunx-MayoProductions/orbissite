"use client"

import { useKindeAuth } from "@kinde-oss/kinde-auth-react"
import { Button } from "@/components/ui/button"
import { LogIn, UserPlus } from "lucide-react"

export function AuthButtons() {
  const { login, register } = useKindeAuth()

  return (
    <div className="flex items-center gap-2">
      <Button 
        variant="ghost" 
        size="sm"
        onClick={() => login()}
        className="flex items-center gap-2"
      >
        <LogIn className="h-4 w-4" />
        Log In
      </Button>
      <Button 
        size="sm"
        onClick={() => register()}
        className="flex items-center gap-2"
      >
        <UserPlus className="h-4 w-4" />
        Sign Up
      </Button>
    </div>
  )
}
