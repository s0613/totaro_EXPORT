"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Video, Users, MapPin } from "lucide-react"

interface MeetingOption {
  id: string
  title: string
  description: string
  duration: string
  type: "video" | "phone" | "in-person"
  icon: React.ReactNode
  calendarUrl: string
}

const meetingOptions: MeetingOption[] = [
  {
    id: "video-consultation",
    title: "화상 상담",
    description: "Google Meet을 통한 화상 상담",
    duration: "30분",
    type: "video",
    icon: <Video className="w-5 h-5" />,
    calendarUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1..." // 실제 구글 캘린더 링크로 교체 필요
  },
  {
    id: "phone-consultation", 
    title: "전화 상담",
    description: "전화를 통한 상담",
    duration: "20분",
    type: "phone",
    icon: <Users className="w-5 h-5" />,
    calendarUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1..." // 실제 구글 캘린더 링크로 교체 필요
  },
  {
    id: "in-person-meeting",
    title: "방문 상담",
    description: "사무실 방문을 통한 대면 상담",
    duration: "60분", 
    type: "in-person",
    icon: <MapPin className="w-5 h-5" />,
    calendarUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1..." // 실제 구글 캘린더 링크로 교체 필요
  }
]

export function MeetingScheduler() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)

  const handleScheduleMeeting = (option: MeetingOption) => {
    // 구글 캘린더 링크로 새 창에서 열기
    window.open(option.calendarUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="meeting-scheduler" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">화상 미팅 신청</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              편리한 시간에 상담을 예약하세요
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              구글 캘린더를 통해 원하는 시간에 상담을 예약할 수 있습니다. 
              화상, 전화, 방문 상담 중 선택하여 진행하세요.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {meetingOptions.map((option) => (
              <Card 
                key={option.id} 
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                  selectedOption === option.id 
                    ? 'ring-2 ring-primary shadow-lg' 
                    : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedOption(option.id)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 text-primary">
                    {option.icon}
                  </div>
                  <CardTitle className="text-xl">{option.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {option.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{option.duration}</span>
                  </div>
                  
                  <div className="flex justify-center">
                    <Badge 
                      variant={option.type === "video" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {option.type === "video" && "화상"}
                      {option.type === "phone" && "전화"}
                      {option.type === "in-person" && "방문"}
                    </Badge>
                  </div>

                  <Button 
                    onClick={(e) => {
                      e.stopPropagation()
                      handleScheduleMeeting(option)
                    }}
                    className="w-full"
                    variant={selectedOption === option.id ? "default" : "outline"}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    예약하기
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-background border border-border rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">예약 안내</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 예약 후 이메일로 확인 메일이 발송됩니다</li>
                  <li>• 화상 상담의 경우 Google Meet 링크가 제공됩니다</li>
                  <li>• 예약 변경이나 취소는 24시간 전까지 가능합니다</li>
                  <li>• 긴급한 문의사항은 전화로 연락주세요: 010-9427-2659</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
