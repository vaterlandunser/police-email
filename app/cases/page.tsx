'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Search, Filter, Eye, AlertTriangle, CheckCircle, Clock, Plus, Download } from 'lucide-react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard-layout'

export default function CasesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const cases = [
    {
      id: 'CASE-2024-001',
      name: '대형 피싱 캠페인 분석',
      type: ['피싱', 'CEO사칭', '대량발송'],
      status: '진행중',
      priority: 'high',
      investigator: '김수사관',
      reporter: '이분석가', // New field
      createdAt: '2024-01-15',
      riskLevel: 'high',
      emailCount: 25, // New field
      filesCount: 8, // New field
      commentsCount: 12, // New field
      description: 'CEO를 사칭한 송금 요청 피싱 메일 분석'
    },
    {
      id: 'CASE-2024-002',
      name: '악성 첨부파일 유포',
      type: ['악성코드', '랜섬웨어', '첨부파일'],
      status: '접수',
      priority: 'medium',
      investigator: '박전문가',
      reporter: '최보안관', // New field
      createdAt: '2024-01-14',
      riskLevel: 'medium',
      emailCount: 5, // New field
      filesCount: 3, // New field
      commentsCount: 3, // New field
      description: '의심스러운 첨부파일에 대한 악성코드 분석'
    },
    {
      id: 'CASE-2024-003',
      name: '대량 스팸 메일 분석',
      type: ['스팸'],
      status: '대기',
      priority: 'low',
      investigator: '이분석 경위',
      reporter: '정보고관',
      createdAt: '2024-01-13',
      riskLevel: 'low',
      emailCount: 15,
      filesCount: 0,
      commentsCount: 0,
      description: '동일 발신자로부터 대량 발송된 스팸 메일 분석'
    },
    {
      id: 'CASE-2024-004',
      name: '랜섬웨어 유포 메일',
      type: ['악성코드', '랜섬웨어'],
      status: '긴급',
      priority: 'high',
      investigator: '박보안 경위',
      reporter: '김수사관',
      createdAt: '2024-01-12',
      riskLevel: 'high',
      emailCount: 2,
      filesCount: 2,
      commentsCount: 5,
      description: '랜섬웨어 유포 목적의 악성 메일 분석'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case '완료': return 'bg-green-100 text-green-800'
      case '진행중': return 'bg-blue-100 text-blue-800'
      case '긴급': return 'bg-red-100 text-red-800'
      case '접수': return 'bg-yellow-100 text-yellow-800' // New status color
      case '대기': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredCases = cases.filter(case_ => {
    const matchesSearch = case_.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         case_.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         case_.investigator.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || case_.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || case_.priority === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">사건 관리</h1>
            <p className="text-gray-600 mt-1">이메일 보안 사건을 체계적으로 관리하세요</p>
          </div>
          <div className="flex space-x-3">
            <Button asChild>
              <Link href="/upload">
                <Plus className="h-4 w-4 mr-2" />
                새 사건 등록
              </Link>
            </Button>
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
                    placeholder="사건 제목, ID, 담당자로 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="상태 필터" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 상태</SelectItem>
                  <SelectItem value="완료">완료</SelectItem>
                  <SelectItem value="진행중">진행중</SelectItem>
                  <SelectItem value="긴급">긴급</SelectItem>
                  <SelectItem value="접수">접수</SelectItem>
                  <SelectItem value="대기">대기</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="우선순위" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 우선순위</SelectItem>
                  <SelectItem value="high">높음</SelectItem>
                  <SelectItem value="medium">보통</SelectItem>
                  <SelectItem value="low">낮음</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Cases List - Table Layout */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-500">
                    <th className="py-3 px-4">사건 ID</th>
                    <th className="py-3 px-4">제목</th>
                    <th className="py-3 px-4">상태</th>
                    <th className="py-3 px-4">우선순위</th>
                    <th className="py-3 px-4">담당자</th>
                    <th className="py-3 px-4">생성일</th>
                    <th className="py-3 px-4">이메일/첨부</th>
                    <th className="py-3 px-4">댓글</th>
                    <th className="py-3 px-4">작업</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCases.map((case_) => (
                    <tr key={case_.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-sm font-medium text-gray-900">{case_.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-medium text-gray-900">{case_.name}</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {case_.type.map((t, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">{t}</Badge>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <Badge className={getStatusColor(case_.status)}>
                          {case_.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <Badge className={getPriorityColor(case_.priority)}>
                          {case_.priority === 'high' ? '높음' : 
                           case_.priority === 'medium' ? '보통' : '낮음'}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">{case_.investigator}</td>
                      <td className="py-4 px-4 text-sm text-gray-700">{case_.createdAt}</td>
                      <td className="py-4 px-4 text-sm text-gray-700">
                        {case_.emailCount}개 이메일<br/>{case_.filesCount}개 첨부
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">
                        <div className="flex items-center space-x-1">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span>{case_.commentsCount}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/cases/${case_.id}`}>
                            <Eye className="h-4 w-4 mr-2" />
                            상세보기
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {filteredCases.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">검색 결과가 없습니다</h3>
              <p className="text-gray-600 mb-4">다른 검색어나 필터를 사용해보세요</p>
              <Button asChild>
                <Link href="/upload">새 사건 등록</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
