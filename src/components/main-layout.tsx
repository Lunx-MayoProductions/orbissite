import { Header } from "@/components/header"

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <footer className="border-t">
        <div className="container flex h-14 items-center justify-center text-sm text-muted-foreground">
          © 2024 Shadcn App. Built with Next.js and shadcn/ui.
        </div>
      </footer>
    </div>
  )
}
