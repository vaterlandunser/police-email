'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Shield, FileText, AlertTriangle, Clock, CheckCircle, Upload, Search, Settings, TrendingUp, Eye, Users } from 'lucide-react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard-layout'

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')

  const stats = [
    { title: '내 담당 사건', value: '12', icon: FileText, color: 'text-blue-600' },
    { title: '오늘 완료', value: '8', icon: CheckCircle, color: 'text-green-600' },
    { title: '고위험 경고', value: '5', icon: AlertTriangle, color: 'text-red-600' },
    { title: '검토 대기', value: '3', icon: Clock, color: 'text-orange-600' },
  ]

  const recentCases = [
    {
      id: 'CASE-2024-001',
      title: '고위험 피싱 메일 탐지 - CEO 사칭',
      status: '고위험',
      priority: 'high',
      time: '5분 전',
      type: 'phishing'
    },
    {
      id: 'CASE-2024-002', 
      title: '사건 #2024-001 분석 완료',
      status: '완료',
      priority: 'medium',
      time: '1시간 전',
      type: 'analysis'
    },
    {
      id: 'CASE-2024-003',
      title: '첨부파일 악성코드 분석 진행중',
      status: '진행중',
      priority: 'high',
      time: '2시간 전',
      type: 'malware'
    }
  ]

  const weeklyProgress = [
    { label: '분석 완료', value: 75 },
    { label: '사건 해결', value: 60 },
    { label: '보고서 작성', value: 90 }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">안녕하세요, 수사관님!</h1>
              <p className="text-blue-100 text-lg">오늘도 안전한 사이버 환경을 위해 수고하고 계시는군요.</p>
            </div>
            <div className="hidden md:block">
              <Shield className="h-24 w-24 text-blue-200" />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-effect border-white/20 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-gray-50 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card className="glass-effect border-white/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <span>최근 활동</span>
                  </CardTitle>
                  <CardDescription>최근 분석 및 사건 처리 현황</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/cases">
                    <Eye className="h-4 w-4 mr-2" />
                    모든 활동 보기
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentCases.map((case_, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${
                        case_.type === 'phishing' ? 'bg-red-100 text-red-600' :
                        case_.type === 'analysis' ? 'bg-green-100 text-green-600' :
                        'bg-orange-100 text-orange-600'
                      }`}>
                        {case_.type === 'phishing' ? <AlertTriangle className="h-4 w-4" /> :
                         case_.type === 'analysis' ? <CheckCircle className="h-4 w-4" /> :
                         <FileText className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{case_.title}</p>
                        <p className="text-sm text-gray-500">{case_.time}</p>
                      </div>
                    </div>
                    <Badge variant={
                      case_.status === '고위험' ? 'destructive' :
                      case_.status === '완료' ? 'default' :
                      'secondary'
                    }>
                      {case_.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Weekly Progress */}
          <div className="space-y-6">
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <span>이번 주 진행률</span>
                </CardTitle>
                <CardDescription>주간 목표 대비 업무량</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {weeklyProgress.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-gray-500">{item.value}%</span>
                    </div>
                    <Progress value={item.value} className="h-2" />
                  </div>
                ))}
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-2">이번 주 목표까지</p>
                  <p className="text-2xl font-bold text-blue-600">2일 남음</p>
                </div>
              </CardContent>
            </Card>
            {/* "빠른 작업" 섹션 삭제됨 */}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
