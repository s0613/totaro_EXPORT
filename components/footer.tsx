export function Footer() {
  const links = [
    { label: "왜 TOTARO", href: "#why" },
    { label: "기능", href: "#features" },
    { label: "요금제", href: "#pricing" },
    { label: "문의", href: "#contact" },
  ]

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground">TOTARO</span>
              <span className="text-xs text-muted-foreground">AI 팀 구독형 글로벌 수출지원</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="text-sm text-muted-foreground">© 2025 TOTARO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
