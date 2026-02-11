import Image from "next/image"
import Link from "next/link"

const teamMembers = [
  {
    name: "태준",
    image: "/images/taejun.webp",
    link: "https://v0-portfolio-website-chi-bay.vercel.app", // 클릭 불가
  },
  {
    name: "승주",
    image: "/images/seungju.webp",
    link: "https://www.songseungju.dev/", // 포트폴리오 링크
  },
  {
    name: "준빈",
    image: "/images/junbin.webp",
    link: "https://v0-portfoliothefstack-gules-psi.vercel.app", 
  },
  {
    name: "상준",
    image: "/images/sangjune2.webp",
    link: "https://sangjune-portfolio.vercel.app/", // 포트폴리오 링크
  },
]

export function Team() {
  return (
    <section id="team" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 text-balance">한 명의 비용으로, 한 팀의 역량을.</h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            당신의 브랜드가 선택받는 순간까지, ACTFINDER 팀이 함께합니다
          </p>
        </div>

        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.name} className="w-full">
              {member.link ? (
                <Link 
                  href={member.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="cursor-pointer transition-transform hover:scale-105 block w-full"
                >
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={`${member.name} 프로필 카드`}
                    width={1920}
                    height={384}
                    className="w-full h-auto"
                  />
                </Link>
              ) : (
                <div className="w-full">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={`${member.name} 프로필 카드`}
                    width={1920}
                    height={384}
                    className="w-full h-auto"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
