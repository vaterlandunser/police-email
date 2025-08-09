'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Filter, Eye, AlertTriangle, CheckCircle, Clock, Mail, FileText, Calendar } from 'lucide-react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard-layout'

export default function AnalysisPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [riskFilter, setRiskFilter] = useState('all')

  const analysisLogs = [
    {
      id: 'LOG-2024-001',
      caseId: 'CASE-2024-001',
      caseName: '고위험 피싱 메일 탐지 - CEO 사칭',
      emailSubject: '[긴급] 해외 송금 요청 - 즉시 처리 바람',
      sender: 'ceo@company-fake.com',
      analysisDate: '2024-01-15 14:30:22',
      status: '완료',
      riskLevel: 'high',
      threatType: '피싱',
      score: 85,
      findings: ['SPF 실패', '도메인 블랙리스트', '의심스러운 첨부파일']
    },
    {
      id: 'LOG-2024-002',
      caseId: 'CASE-2024-002',
      caseName: '악성 첨부파일 분석',
      emailSubject: '중요 문서 검토 요청',
      sender: 'partner@suspicious-domain.com',
      analysisDate: '2024-01-14 16:45:11',
      status: '완료',
      riskLevel: 'medium',
      threatType: '악성코드',
      score: 65,
      findings: ['DKIM 없음', '의심스러운 JavaScript', '알려진 악성 해시']
    },
    {
      id: 'LOG-2024-003',
      caseId: 'CASE-2024-003',
      caseName: '대량 스팸 메일 분석',
      emailSubject: '특별 할인 혜택 안내',
      sender: 'noreply@spam-sender.net',
      analysisDate: '2024-01-13 09:15:33',
      status: '분석중',
      riskLevel: 'low',
      threatType: '스팸',
      score: 35,
      findings: ['대량 발송', '수신거부 링크 없음']
    },
    {
      id: 'LOG-2024-004',
      caseId: 'CASE-2024-004',
      caseName: '랜섬웨어 유포 메일',
      emailSubject: '청구서 확인 요청',
      sender: 'billing@fake-company.org',
      analysisDate: '2024-01-12 11:22:45',
      status: '완료',
      riskLevel: 'high',
      threatType: '랜섬웨어',
      score: 92,
      findings: ['악성 첨부파일', 'C&C 서버 통신', '암호화 루틴 탐지']
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case '완료': return 'bg-green-100 text-green-800'
      case '분석중': return 'bg-blue-100 text-blue-800'
      case '대기': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-600" />
      case 'medium': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'low': return <CheckCircle className="h-4 w-4 text-green-600" />
      default: return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-red-600'
    if (score >= 50) return 'text-yellow-600'
    return 'text-green-600'
  }

  const filteredLogs = analysisLogs.filter(log => {
    const matchesSearch = log.emailSubject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.caseId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || log.status === statusFilter
    const matchesRisk = riskFilter === 'all' || log.riskLevel === riskFilter
    
    return matchesSearch && matchesStatus && matchesRisk
  })

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">메일 분석 결과</h1>
            <p className="text-gray-600 mt-1">사건에 업로드된 메일 분석 로그 및 결과를 확인합니다</p>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="이메일 제목, 발신자, 사건번호로 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="분석 상태" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 상태</SelectItem>
                  <SelectItem value="완료">완료</SelectItem>
                  <SelectItem value="분석중">분석중</SelectItem>
                  <SelectItem value="대기">대기</SelectItem>
                </SelectContent>
              </Select>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="위험도" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 위험도</SelectItem>
                  <SelectItem value="high">높음</SelectItem>
                  <SelectItem value="medium">보통</SelectItem>
                  <SelectItem value="low">낮음</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        <div className="grid gap-6">
          {filteredLogs.map((log) => (
            <Card key={log.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getRiskIcon(log.riskLevel)}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{log.emailSubject}</h3>
                          <p className="text-sm text-gray-500">사건: {log.caseId} • {log.caseName}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Badge className={getStatusColor(log.status)}>
                          {log.status}
                        </Badge>
                        <Badge className={getRiskColor(log.riskLevel)}>
                          {log.riskLevel === 'high' ? '높음' : 
                           log.riskLevel === 'medium' ? '보통' : '낮음'}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500">발신자</p>
                        <p className="text-sm font-mono">{log.sender}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">위협 유형</p>
                        <p className="text-sm">{log.threatType}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">위험 점수</p>
                        <p className={`text-sm font-bold ${getScoreColor(log.score)}`}>{log.score}/100</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">분석 시간</p>
                        <p className="text-sm">{log.analysisDate}</p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-500 mb-2">주요 발견사항</p>
                      <div className="flex flex-wrap gap-2">
                        {log.findings.map((finding, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {finding}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/analysis/${log.caseId}/detail`}> {/* Changed to direct link */}
                        <Eye className="h-4 w-4 mr-2" />
                        상세 분석 결과
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredLogs.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">분석 결과가 없습니다</h3>
              <p className="text-gray-600 mb-4">다른 검색어나 필터를 사용해보세요</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
