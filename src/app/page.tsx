"use client"

import { useKindeAuth } from "@kinde-oss/kinde-auth-react"
import { MainLayout } from "@/components/main-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Palette, Shield, Zap, Moon, Sun } from "lucide-react"

export default function Home() {
  const { isAuthenticated, user } = useKindeAuth()

  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Next.js 14",
      description: "Built with the latest App Router and React Server Components"
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "shadcn/ui",
      description: "Beautiful, accessible components built with Radix UI and Tailwind CSS"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Kinde Auth",
      description: "Secure authentication with user management out of the box"
    },
    {
      icon: <Moon className="h-8 w-8" />,
      title: "Dark Mode",
      description: "Seamless light/dark mode switching with next-themes"
    }
  ]

  return (
    <MainLayout>
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="flex-1 w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2 text-center justify-center">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Wir sind{" "}
                  <span className="bg-gradient-to-tr from-zinc-200 to-zinc-700 bg-clip-text text-transparent">EliSMP</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Ein moderner, guter und skrukturierter MInecraft Server!
                </p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge variant="secondary">Sicher</Badge>
                <Badge variant="secondary">Cool</Badge>
                <Badge variant="secondary">Spaßig</Badge>
                <Badge variant="secondary">Nett</Badge>
                <Badge variant="secondary">Einfach</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-neutral-900 justify-center items-center">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Modernes Setting!
                </h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Minecraft aus 1988? Nicht wir! Wir sind modern und zuverlässig!
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-5 py-16">
              <div className="border-zinc-800 bg-gray-100 dark:bg-neutral-950 p-8 rounded-3xl text-center flex-1 text-2xl ">
                <h1 className="font-bold">Sicherheit vor Design!</h1>
                <p>Wir nehmen Sicherheit ernst! Eure Daten sind sicherer als irh denkt, also keine Angst.
                </p>
              </div>
              <div className="border-zinc-800 bg-gray-100 dark:bg-neutral-950 p-8 rounded-3xl text-center flex-1 text-2xl ">
                <h1 className="font-bold">User haben Priorität!</h1>
                <p>Nur Team Vorschläge annehmen? Nicht wir! Die User haben auch Rechte.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                 Wir freuen uns auf dich!
                </h2>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                Also interresiert? Na dann los!
                </p>
              </div>
              <div className="flex gap-4">

                  <>
                    <Button size="lg">
                      Noch heute joinen!
                    </Button>
                    
                  </>

              </div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
