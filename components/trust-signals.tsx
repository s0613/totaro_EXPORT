import Link from "next/link"

export function TrustSignals() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            검증 가능한 정보
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            TOTARO의 정보는 모두 공개되어 있으며 직접 확인하실 수 있습니다
          </p>
        </div>

        {/* Verification Links */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/editorial"
              className="group p-8 bg-muted/30 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all text-center"
            >
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                편집 정책 확인
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                정보 검증 프로세스와 편집 원칙을 확인하세요
              </p>
            </Link>

            <Link
              href="/terms"
              className="group p-8 bg-muted/30 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all text-center"
            >
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                사업자 정보 확인
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                주식회사 토타로 인터내셔널<br />
                사업자번호: 655-88-03391
              </p>
            </Link>

            <Link
              href="/#team"
              className="group p-8 bg-muted/30 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all text-center"
            >
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                팀원 자격증 확인
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                각 팀원의 경력, 학력, 자격증을<br />
                포트폴리오에서 확인하세요
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
