'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Shield, Search, Upload, Download, ExternalLink, AlertTriangle, TrendingUp, Globe, FileText, RefreshCw, CheckCircle, Clock } from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'

export default function ThreatIntelligencePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const threatFeedData = [
    {
      id: 'TI-2024-001',
      type: 'IP',
      value: '192.168.100.50',
      threat: 'C&C Server',
      severity: 'high',
      source: 'KISA',
      lastSeen: '2024-01-15',
      confidence: 95,
      description: '랜섬웨어 C&C 서버로 확인'
    },
    {
      id: 'TI-2024-002',
      type: 'Domain',
      value: 'fake-bank.com',
      threat: 'Phishing',
      severity: 'high',
      source: 'PhishTank',
      lastSeen: '2024-01-15',
      confidence: 88,
      description: '은행 사칭 피싱 사이트'
    },
    {
      id: 'TI-2024-003',
      type: 'Hash',
      value: 'd41d8cd98f00b204e9800998ecf8427e',
      threat: 'Malware',
      severity: 'medium',
      source: 'VirusTotal',
      lastSeen: '2024-01-15',
      confidence: 92,
      description: '트로이목마 변종'
    },
    {
      id: 'TI-2024-004',
      type: 'URL',
      value: 'http://malicious-site.org/login',
      threat: 'Phishing',
      severity: 'high',
      source: 'VirusTotal',
      lastSeen: '2024-01-12',
      confidence: 90,
      description: '가짜 로그인 페이지'
    }
  ]

  const apiSources = [
    { name: 'KISA C-TAS (IP/URL 리스트)', status: '연결됨', lastSync: '2024-01-15 10:30', records: 15420 },
    { name: 'PhishTank (악성 도메인)', status: '연결됨', lastSync: '2024-01-15 10:25', records: 8932 },
    { name: 'VirusTotal (악성 Hash 정보)', status: '연결됨', lastSync: '2024-01-15 10:20', records: 12456 },
  ]

  const handleSearch = async () => {
    setIsSearching(true)
    // Simulate search
    setTimeout(() => {
      setIsSearching(false)
    }, 1000)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload and processing
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          alert('**건의 중복이 제거된 위협 정보가 추가되었습니다.')
          return 100
        }
        return prev + 20
      })
    }, 500)
  }

  const handleApiSync = (sourceName: string) => {
    alert(`${sourceName}와 동기화를 시작합니다.`)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case '연결됨': return 'bg-green-100 text-green-800'
      case '제한됨': return 'bg-yellow-100 text-yellow-800'
      case '오류': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getThreatBadgeColor = (threatType: string) => {
    switch (threatType) {
      case 'Phishing': return 'bg-blue-100 text-blue-800';
      case 'Malware': return 'bg-purple-100 text-purple-800';
      case 'C&C Server': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  const filteredThreats = threatFeedData.filter(item => 
    item.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.threat.toLowerCase().includes(searchQuery.toLowerCase()) ||
    searchQuery === ''
  )

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">위협 인텔리전스</h1>
            <p className="text-gray-600 mt-1">실시간 위협 정보 및 외부 위협 인텔리전스 연동</p>
          </div>
        </div>

        <Tabs defaultValue="threat-feed" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="threat-feed">위협 피드</TabsTrigger>
            <TabsTrigger value="virustotal">VirusTotal</TabsTrigger>
            <TabsTrigger value="threat-analysis">위협 분석</TabsTrigger>
          </TabsList>

          <TabsContent value="threat-feed" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span>위협 피드 관리</span>
                </CardTitle>
                <CardDescription>다양한 소스의 위협 정보를 통합 관리</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4 mb-6">
                  <Input
                    placeholder="IP, 도메인, 해시값으로 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleSearch} disabled={isSearching || !searchQuery}>
                    {isSearching ? (
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Search className="h-4 w-4 mr-2" />
                    )}
                    검색
                  </Button>
                </div>

                {/* Search Results - Table Layout */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-500">
                        <th className="py-3 px-4">유형</th>
                        <th className="py-3 px-4">값</th>
                        <th className="py-3 px-4">위협 유형</th>
                        <th className="py-3 px-4">신뢰도</th>
                        <th className="py-3 px-4">소스</th>
                        <th className="py-3 px-4">최종 확인</th>
                        <th className="py-3 px-4">설명</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredThreats.map((item) => (
                        <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm font-medium text-gray-900">{item.type}</td>
                          <td className="py-4 px-4 text-sm font-mono">{item.value}</td>
                          <td className="py-4 px-4">
                            <Badge className={getThreatBadgeColor(item.threat)}>
                              {item.threat}
                            </Badge>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-700">{item.confidence}%</span>
                              <div className="w-20 bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${
                                    item.confidence >= 80 ? 'bg-red-500' :
                                    item.confidence >= 60 ? 'bg-yellow-500' :
                                    'bg-green-500'
                                  }`}
                                  style={{ width: `${item.confidence}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-700">{item.source}</td>
                          <td className="py-4 px-4 text-sm text-gray-700">{item.lastSeen}</td>
                          <td className="py-4 px-4 text-sm text-gray-700">{item.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* 외부 위협 인텔리전스 API 연동 - Moved here */}
            <Card>
              <CardHeader>
                <CardTitle>외부 위협 인텔리전스 API 연동</CardTitle>
                <CardDescription>외부 소스와의 연동 상태 및 동기화 관리</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {apiSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
                          <ExternalLink className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{source.name}</p>
                          <p className="text-sm text-gray-600">
                            마지막 동기화: {source.lastSync} • {source.records.toLocaleString()}건
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(source.status)}>
                          {source.status}
                        </Badge>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleApiSync(source.name)}
                        >
                          <RefreshCw className="h-4 w-4 mr-1" />
                          데이터 수정
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="threat-analysis" className="space-y-6"> {/* Renamed from 'upload' */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Upload className="h-5 w-5 text-blue-600" />
                    <span>위협 정보 업로드</span>
                  </CardTitle>
                  <CardDescription>Excel 파일을 업로드하여 위협 정보를 추가합니다 (중복 데이터 자동 제거)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-gray-600 mb-2">여기에 Excel 파일을 끌어다 놓거나 클릭하여 업로드</p>
                    <input
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="threat-upload"
                    />
                    <Button variant="outline" onClick={() => document.getElementById('threat-upload')?.click()}>
                      파일 선택
                    </Button>
                    {isUploading && (
                      <div className="mt-4">
                        <Progress value={uploadProgress} />
                        <p className="text-sm text-gray-600 mt-2">처리 중... {uploadProgress}%</p>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-end space-x-2 mt-4">
                    <Button variant="outline">업로드 및 중복 제거</Button>
                    <Button variant="outline" className="bg-green-500 text-white hover:bg-green-600">현재 리스트 다운로드 (Excel)</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Download className="h-5 w-5 text-blue-600" />
                    <span>위협 정보 다운로드</span>
                  </CardTitle>
                  <CardDescription>현재 시스템에 등록된 위협 정보를 다운로드합니다</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    VPN IP 리스트 다운로드
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    악성 도메인 리스트 다운로드
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    전체 위협 정보 다운로드
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="virustotal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span>VirusTotal 조회</span>
                </CardTitle>
                <CardDescription>파일 해시값을 입력하여 VirusTotal에서 악성코드 정보를 조회합니다</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4 mb-6">
                  <Input
                    placeholder="파일 해시값을 입력하세요 (MD5, SHA1, SHA256)"
                    className="flex-1"
                  />
                  <Button>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    VirusTotal 조회
                  </Button>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    VirusTotal API를 통해 파일의 악성코드 탐지 결과를 실시간으로 조회할 수 있습니다.
                    해시값 입력 후 조회 버튼을 클릭하세요.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
