'use client'

import { useState, useEffect, useMemo, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { X, ChevronDown, ChevronRight, MapPin, Shield, AlertTriangle, CheckCircle, Brain, FileText, ExternalLink, Download, Navigation } from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { DashboardLayout } from '@/components/dashboard-layout'
import Link from 'next/link'

// Mock detailed analysis data for different cases
export const mockAnalysisDetails: { [key: string]: any } = {
  'CASE-2024-001': {
    emailInfo: {
      subject: '[긴급] 해외 송금 요청 - 즉시 처리 바람',
      from: 'ceo@company-fake.com',
      to: 'finance@company.com',
      date: '2024-01-15 14:23:45',
      messageId: '<fake123@company-fake.com>',
      size: '2.3 KB',
      senderDomain: 'company-fake.com',
      domainStatus: 'danger',
    },
    headers: `Received: from mail.company-fake.com (203.123.45.67) by mx.company.com
Date: Mon, 15 Jan 2024 14:23:45 +0900
From: CEO <ceo@company-fake.com>
To: finance@company.com
Subject: [긴급] 해외 송금 요청 - 즉시 처리 바람
Message-ID: <fake123@company-fake.com>
Return-Path: bounce@malicious-server.com
Reply-To: urgent@temp-mail.org`,
    authentication: {
      spf: { result: '실패', status: 'fail', details: 'SPF 레코드 검증 실패 - 발신 서버가 허용되지 않음', recommendation: '발신자 도메인의 SPF 설정을 확인하세요.' },
      dmarc: { result: '실패', status: 'fail', details: 'DMARC 정책 위반 - 격리 권장', recommendation: '발신자 도메인의 DMARC 설정을 확인하세요.' },
      dkim: { result: '없음', status: 'warning', details: 'DKIM 서명이 존재하지 않음', recommendation: 'DKIM 서명 설정을 확인하세요.' }
    },
    additionalAnalysis: {
      returnPath: { suspicious: true, reason: '발신자와 다른 도메인 사용', actualValue: 'bounce@malicious-server.com', expectedPattern: '발신자 도메인과 일치', riskScore: 75 },
      replyTo: { suspicious: true, reason: '임시 메일 서비스 도메인', actualValue: 'urgent@temp-mail.org', expectedPattern: '발신자와 동일하거나 관련 도메인', riskScore: 80 },
      originServer: { suspicious: true, reason: '알려진 악성 서버', actualValue: 'mail.suspicious-server.com', expectedPattern: '발신 도메인의 공식 메일 서버', riskScore: 90 },
      messageId: { suspicious: false, reason: '정상적인 형식', actualValue: '<fake123@company-fake.com>', expectedPattern: '발신 도메인과 일치하는 형식', riskScore: 15 }
    },
    routing: {
      sourceIP: { ip: '203.123.45.67', type: '발신지', status: '위험', country: 'CN', isp: 'Suspicious Hosting', lat: 39.9042, lng: 116.4074, location: "베이징, 중국" },
      relayIPs: [
        { ip: '192.168.1.100', type: '경유지', status: '정상', country: 'KR', isp: 'Company ISP', lat: 37.5665, lng: 126.9780, location: "서울, 한국" },
      ],
      destIP: { ip: '10.0.0.50', type: '목적지', status: '정상', country: 'KR', isp: 'Internal Network', lat: 37.5665, lng: 126.9780, location: "서울, 한국" }
    },
    overallScore: 85,
    nlpAnalysis: {
      urgencyKeywords: ["긴급", "즉시", "24시간 이내"],
      authorityKeywords: ["대표이사", "CEO", "관리자"],
      suspiciousPatterns: ["계정 정지", "비밀번호 만료", "확인 필요"],
      sentimentScore: 0.8,
      riskScore: 85,
    },
    attachments: [
      { 
        filename: 'urgent_payment.pdf', 
        hash: '275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f',
        size: '2.5MB',
        vtDetection: '45/70',
        riskLevel: 'high',
        virusTotalUrl: 'https://www.virustotal.com/gui/file/275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f/detection',
        threats: ['EICAR-Test-File', '의심스러운 JavaScript 코드', '랜섬웨어 변종']
      }
    ],
    analysisResults: [
      { id: 'ar-001', type: 'SPF 검증', result: '실패', status: '실패', description: 'SPF 레코드 검증 실패 - 발신 서버가 허용되지 않음' },
      { id: 'ar-002', type: 'DMARC 서명', result: '실패', status: '실패', description: 'DMARC 정책 위반 - 격리 권장' },
      { id: 'ar-003', type: '도메인 평판', result: '악성', status: '실패', description: '발신 도메인이 블랙리스트에 등록됨' },
      { id: 'ar-004', type: '첨부파일 검사', result: '악성', status: '실패', description: 'PDF 파일에서 악성코드 발견' }
    ]
  },
  'CASE-2024-002': {
    emailInfo: {
      subject: '중요 문서 검토 요청',
      from: 'partner@suspicious-domain.com',
      to: 'user@company.com',
      date: '2024-01-14 16:45:11',
      messageId: '<docreq@suspicious-domain.com>',
      size: '5.1 MB',
      senderDomain: 'suspicious-domain.com',
      domainStatus: 'warning',
    },
    headers: `Received: from suspicious-domain.com (104.20.30.40) by mx.company.com
Date: Tue, 14 Jan 2024 16:45:11 +0900
From: Partner <partner@suspicious-domain.com>
To: user@company.com
Subject: 중요 문서 검토 요청
Message-ID: <docreq@suspicious-domain.com>
Return-Path: partner@suspicious-domain.com
Reply-To: partner@suspicious-domain.com`,
    authentication: {
      spf: { result: '통과', status: 'pass', details: 'SPF 레코드 검증 통과', recommendation: 'SPF 레코드가 올바르게 설정되어 있습니다.' },
      dmarc: { result: '없음', status: 'warning', details: 'DMARC 정책이 설정되지 않음', recommendation: 'DMARC 정책 설정을 고려하세요.' },
      dkim: { result: '실패', status: 'fail', details: 'DKIM 서명 불일치', recommendation: 'DKIM 서명 설정을 확인하세요.' }
    },
    additionalAnalysis: {
      returnPath: { suspicious: false, reason: '발신자와 동일 도메인 사용', actualValue: 'partner@suspicious-domain.com', expectedPattern: '발신자 도메인과 일치', riskScore: 20 },
      replyTo: { suspicious: false, reason: '발신자와 동일 도메인 사용', actualValue: 'partner@suspicious-domain.com', expectedPattern: '발신자와 동일하거나 관련 도메인', riskScore: 15 },
      originServer: { suspicious: true, reason: '클라우드 서비스 IP, 평판 낮음', actualValue: '104.20.30.40', expectedPattern: '발신 도메인의 공식 메일 서버', riskScore: 60 },
      messageId: { suspicious: false, reason: '정상적인 형식', actualValue: '<docreq@suspicious-domain.com>', expectedPattern: '발신 도메인과 일치하는 형식', riskScore: 10 }
    },
    routing: {
      sourceIP: { ip: '104.20.30.40', type: '발신지', status: '주의', country: 'US', isp: 'Cloudflare', lat: 37.7749, lng: -122.4194, location: "샌프란시스코, 미국" },
      relayIPs: [],
      destIP: { ip: '10.0.0.50', type: '목적지', status: '정상', country: 'KR', isp: 'Internal Network', lat: 37.5665, lng: 126.9780, location: "서울, 한국" }
    },
    overallScore: 65,
    nlpAnalysis: {
      urgencyKeywords: ["검토", "요청"],
      authorityKeywords: [],
      suspiciousPatterns: ["문서", "확인"],
      sentimentScore: 0.5,
      riskScore: 60,
    },
    attachments: [
      { 
        filename: 'invoice.zip', 
        hash: 'd41d8cd98f00b204e9800998ecf8427e',
        size: '1.2MB',
        vtDetection: '10/70',
        riskLevel: 'medium',
        virusTotalUrl: 'https://www.virustotal.com/gui/file/d41d8cd98f00b204e9800998ecf8427e/detection',
        threats: ['압축 파일', '내부 스크립트', '난독화']
      }
    ],
    analysisResults: [
      { id: 'ar-005', type: 'SPF 검증', result: '통과', status: '성공', description: 'SPF 레코드 검증 통과' },
      { id: 'ar-006', type: 'DKIM 서명', result: '실패', status: '실패', description: 'DKIM 서명 불일치' },
      { id: 'ar-007', type: '도메인 평판', result: '주의', status: '주의', description: '발신 도메인 평판 낮음' },
      { id: 'ar-008', type: '첨부파일 검사', result: '의심', status: '주의', description: '압축 파일 내 의심스러운 스크립트 발견' }
    ]
  },
  'CASE-2024-003': {
    emailInfo: {
      subject: '특별 할인 혜택 안내',
      from: 'noreply@spam-sender.net',
      to: 'user@company.com',
      date: '2024-01-13 09:15:33',
      messageId: '<promo@spam-sender.net>',
      size: '0.8 KB',
      senderDomain: 'spam-sender.net',
      domainStatus: 'normal',
    },
    headers: `Received: from spam-sender.net (185.10.20.30) by mx.company.com
Date: Wed, 13 Jan 2024 09:15:33 +0900
From: Promotions <noreply@spam-sender.net>
To: user@company.com
Subject: 특별 할인 혜택 안내
Message-ID: <promo@spam-sender.net>`,
    authentication: {
      spf: { result: '통과', status: 'pass', details: 'SPF 레코드 통과', recommendation: 'SPF 레코드가 올바르게 설정되어 있습니다.' },
      dmarc: { result: '없음', status: 'warning', details: 'DMARC 정책 없음', recommendation: 'DMARC 정책 설정을 고려하세요.' },
      dkim: { result: '통과', status: 'pass', details: 'DKIM 서명 유효', recommendation: 'DKIM 서명이 정상적으로 검증되었습니다.' }
    },
    additionalAnalysis: {
      returnPath: { suspicious: false, reason: '정상', actualValue: 'noreply@spam-sender.net', expectedPattern: '발신자 도메인과 일치', riskScore: 10 },
      replyTo: { suspicious: false, reason: '정상', actualValue: 'noreply@spam-sender.net', expectedPattern: '발신자와 동일하거나 관련 도메인', riskScore: 5 },
      originServer: { suspicious: false, reason: '정상', actualValue: '185.10.20.30', expectedPattern: '발신 도메인의 공식 메일 서버', riskScore: 10 },
      messageId: { suspicious: false, reason: '정상적인 형식', actualValue: '<promo@spam-sender.net>', expectedPattern: '발신 도메인과 일치하는 형식', riskScore: 5 }
    },
    routing: {
      sourceIP: { ip: '185.10.20.30', type: '발신지', status: '정상', country: 'DE', isp: 'Spam Hosting', lat: 52.5200, lng: 13.4050, location: "베를린, 독일" },
      relayIPs: [],
      destIP: { ip: '10.0.0.50', type: '목적지', status: '정상', country: 'KR', isp: 'Internal Network', lat: 37.5665, lng: 126.9780, location: "서울, 한국" }
    },
    overallScore: 35,
    nlpAnalysis: {
      urgencyKeywords: [],
      authorityKeywords: [],
      suspiciousPatterns: ["할인", "혜택", "클릭"],
      sentimentScore: 0.2,
      riskScore: 30,
    },
    attachments: [],
    analysisResults: [
      { id: 'ar-009', type: 'SPF 검증', result: '통과', status: '성공', description: 'SPF 레코드 검증 통과' },
      { id: 'ar-010', type: 'DKIM 서명', result: '통과', status: '성공', description: 'DKIM 서명 유효' },
      { id: 'ar-011', type: '도메인 평판', result: '정상', status: '성공', description: '발신 도메인 평판 정상' },
      { id: 'ar-012', type: '본문 키워드', result: '주의', status: '주의', description: '스팸성 키워드 다수 포함' }
    ]
  },
  'CASE-2024-004': {
    emailInfo: {
      subject: '청구서 확인 요청',
      from: 'billing@fake-company.org',
      to: 'user@company.com',
      date: '2024-01-12 11:22:45',
      messageId: '<invoice@fake-company.org>',
      size: '1.5 MB',
      senderDomain: 'fake-company.org',
      domainStatus: 'danger',
    },
    headers: `Received: from fake-company.org (172.16.20.30) by mx.company.com
Date: Thu, 12 Jan 2024 11:22:45 +0900
From: Billing Dept <billing@fake-company.org>
To: user@company.com
Subject: 청구서 확인 요청
Message-ID: <invoice@fake-company.org>
Return-Path: support@fake-company.org
Reply-To: support@fake-company.org`,
    authentication: {
      spf: { result: '실패', status: 'fail', details: 'SPF 레코드 불일치', recommendation: '발신자 도메인의 SPF 설정을 확인하세요.' },
      dmarc: { result: '실패', status: 'fail', details: 'DMARC 정책 위반', recommendation: '발신자 도메인의 DMARC 설정을 확인하세요.' },
      dkim: { result: '없음', status: 'warning', details: 'DKIM 서명 없음', recommendation: 'DKIM 서명 설정을 확인하세요.' }
    },
    additionalAnalysis: {
      returnPath: { suspicious: true, reason: '발신자와 다른 서브도메인 사용', actualValue: 'support@fake-company.org', expectedPattern: '발신자 도메인과 일치', riskScore: 80 },
      replyTo: { suspicious: true, reason: '발신자와 다른 서브도메인 사용', actualValue: 'support@fake-company.org', expectedPattern: '발신자와 동일하거나 관련 도메인', riskScore: 70 },
      originServer: { suspicious: true, reason: '알려지지 않은 서버', actualValue: '172.16.20.30', expectedPattern: '발신 도메인의 공식 메일 서버', riskScore: 95 },
      messageId: { suspicious: false, reason: '정상적인 형식', actualValue: '<invoice@fake-company.org>', expectedPattern: '발신 도메인과 일치하는 형식', riskScore: 20 }
    },
    routing: {
      sourceIP: { ip: '172.16.20.30', type: '발신지', status: '위험', country: 'RU', isp: 'Malicious Hosting', lat: 55.7558, lng: 37.6173, location: "모스크바, 러시아" },
      relayIPs: [
        { ip: '10.0.0.1', type: '경유지', status: '정상', country: 'KR', isp: 'Company ISP', lat: 37.5665, lng: 126.9780, location: "서울, 한국" },
      ],
      destIP: { ip: '10.0.0.50', type: '목적지', status: '정상', country: 'KR', isp: 'Internal Network', lat: 37.5665, lng: 126.9780, location: "서울, 한국" }
    },
    overallScore: 92,
    nlpAnalysis: {
      urgencyKeywords: ["확인 요청", "즉시"],
      authorityKeywords: ["청구서"],
      suspiciousPatterns: ["결제", "링크 클릭"],
      sentimentScore: 0.9,
      riskScore: 90,
    },
    attachments: [
      { 
        filename: 'invoice.doc', 
        hash: 'a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0',
        size: '0.8MB',
        vtDetection: '60/70',
        riskLevel: 'high',
        virusTotalUrl: 'https://www.virustotal.com/gui/file/a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0/detection',
        threats: ['매크로 포함', '악성 문서', 'C&C 통신 시도']
      }
    ]
  },
};

// Helper functions
const getStatusIcon = (status: string) => {
  if (status === "pass" || status === "normal" || status === "성공") {
    return <CheckCircle className="w-4 h-4 text-green-600" />
  } else if (status === "warning" || status === "suspicious" || status === "주의") {
    return <AlertTriangle className="w-4 h-4 text-orange-600" />
  } else {
    return <X className="w-4 h-4 text-red-600" />
  }
}

const getStatusText = (status: string) => {
  const statusMap: { [key: string]: string } = {
    pass: "정상",
    fail: "실패",
    warning: "주의",
    normal: "정상",
    suspicious: "의심",
    danger: "위험",
    성공: "성공",
    실패: "실패",
    주의: "주의",
  }
  return statusMap[status] || status
}

// AuthenticationDetail Component
function AuthenticationDetail({
  type,
  status,
  record,
  explanation,
  recommendation,
}: {
  type: string
  status: string
  record: string
  explanation: string
  recommendation: string
}) {
  const [showDetails, setShowDetails] = useState(false)
  return (
    <div className="text-center p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-center space-x-2 mb-2">
        {getStatusIcon(status)}
        <span className="font-medium">{type}</span>
      </div>
      <p className="text-sm text-gray-600 mb-2">{getStatusText(status)}</p>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowDetails(!showDetails)}
        className="text-xs bg-transparent"
      >
        {showDetails ? "간단히" : "상세보기"}
      </Button>
      {showDetails && (
        <div className="mt-3 p-3 bg-white rounded border text-left">
          <div className="space-y-2">
            <div>
              <span className="text-xs font-medium text-gray-600">레코드:</span>
              <p className="text-xs font-mono bg-gray-100 p-1 rounded mt-1 break-all">{record}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-600">판단 근거:</span>
              <p className="text-xs text-gray-700 mt-1">{explanation}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-600">권장사항:</span>
              <p className="text-xs text-blue-600 mt-1">{recommendation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// AdditionalAnalysisDetail Component
function AdditionalAnalysisDetail({
  title,
  status,
  actualValue,
  expectedPattern,
  riskReason,
  riskScore,
}: {
  title: string
  status: string
  actualValue: string
  expectedPattern: string
  riskReason: string
  riskScore: number
}) {
  const [showDetails, setShowDetails] = useState(false)
  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{title}</span>
        <div className="flex items-center space-x-2">
          {getStatusIcon(status)}
          <span className="text-xs">{getStatusText(status)}</span>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowDetails(!showDetails)}
        className="text-xs w-full bg-transparent"
      >
        {showDetails ? "간단히" : "상세 분석"}
      </Button>
      {showDetails && (
        <div className="mt-3 p-3 bg-white rounded border">
          <div className="space-y-3">
            <div>
              <span className="text-xs font-medium text-gray-600">실제 값:</span>
              <p className="text-xs font-mono bg-gray-100 p-1 rounded mt-1 break-all">{actualValue}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-600">정상 패턴:</span>
              <p className="text-xs text-gray-700 mt-1">{expectedPattern}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-600">판단 근거:</span>
              <p className="text-xs text-gray-700 mt-1">{riskReason}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-600">위험 점수:</span>
              <div className="flex items-center space-x-2 mt-1">
                <Progress value={riskScore} className="flex-1 h-2" />
                <span className="text-xs font-medium">{riskScore}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// IPAnalysisDetail Component
function IPAnalysisDetail({
  type,
  ip,
  status,
  location,
  reputation,
  blacklistCount,
  whoisInfo,
  pastIncidents,
}: {
  type: string
  ip: string
  status: string
  location: string
  reputation: number
  blacklistCount: number
  whoisInfo: string
  pastIncidents: string[]
}) {
  const [showDetails, setShowDetails] = useState(false)
  return (
    <div className="text-center p-4 bg-gray-50 rounded-lg">
      <div className="font-medium mb-2">{type}</div>
      <div className="font-mono text-sm mb-2">{ip}</div>
      <div className="text-xs text-gray-600 mb-2">{location}</div>
      <div className="flex items-center justify-center space-x-1 mb-2">
        {getStatusIcon(status)}
        <span className="text-xs">{getStatusText(status)}</span>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowDetails(!showDetails)}
        className="text-xs bg-transparent"
      >
        {showDetails ? "간단히" : "상세 분석"}
      </Button>
      {showDetails && (
        <div className="mt-3 p-3 bg-white rounded border text-left">
          <div className="space-y-2">
            <div>
              <span className="text-xs font-medium text-gray-600">평판 점수:</span>
              <div className="flex items-center space-x-2 mt-1">
                <Progress value={reputation} className="flex-1 h-2" />
                <span className="text-xs font-medium">{reputation}/100</span>
              </div>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-600">블랙리스트:</span>
              <p className="text-xs mt-1">
                {blacklistCount > 0 ? (
                  <span className="text-red-600">{blacklistCount}개 리스트에 등록됨</span>
                ) : (
                  <span className="text-green-600">블랙리스트 없음</span>
                )}
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-600">WHOIS 정보:</span>
              <p className="text-xs text-gray-700 mt-1">{whoisInfo}</p>
            </div>
            {pastIncidents.length > 0 && (
              <div>
                <span className="text-xs font-medium text-gray-600">과거 악성 활동:</span>
                <div className="mt-1 space-y-1">
                  {pastIncidents.map((incident, index) => (
                    <p key={index} className="text-xs text-red-600 bg-red-50 p-1 rounded">
                      {incident}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Enhanced RouteMap Component (완전 자체 구현)
function RouteMap({
  sourceIP,
  relayIPs,
  destIP,
}: {
  sourceIP: { ip: string; lat: number; lng: number; location: string; status: string }
  relayIPs: { ip: string; lat: number; lng: number; location: string; status: string }[]
  destIP: { ip: string; lat: number; lng: number; location: string; status: string }
}) {
  const [isInteractive, setIsInteractive] = useState(false)

  // 좌표를 SVG 좌표계로 변환하는 함수
  const convertToSVG = (lat: number, lng: number) => {
    // 간단한 메르카토르 투영법 사용
    const x = ((lng + 180) / 360) * 800
    const y = ((90 - lat) / 180) * 400
    return { x, y }
  }

  const sourcePos = convertToSVG(sourceIP.lat, sourceIP.lng)
  const destPos = convertToSVG(destIP.lat, destIP.lng)
  const relayPositions = relayIPs.map(relay => convertToSVG(relay.lat, relay.lng))

  // 경로 생성
  const createPath = () => {
    let path = `M ${sourcePos.x} ${sourcePos.y}`
    
    if (relayPositions.length > 0) {
      relayPositions.forEach(pos => {
        path += ` L ${pos.x} ${pos.y}`
      })
    }
    
    path += ` L ${destPos.x} ${destPos.y}`
    return path
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case '위험': return '#ef4444'
      case '주의': return '#f97316'
      case '정상': return '#22c55e'
      default: return '#6b7280'
    }
  }

  const calculateDistance = () => {
    // 간단한 거리 계산 (하버사인 공식 사용)
    const R = 6371 // 지구 반지름 (km)
    const dLat = (destIP.lat - sourceIP.lat) * Math.PI / 180
    const dLng = (destIP.lng - sourceIP.lng) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(sourceIP.lat * Math.PI / 180) * Math.cos(destIP.lat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return Math.round(R * c)
  }

  return (
    <div className="bg-gray-100 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium text-center flex-1">이메일 라우팅 경로</h4>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsInteractive(!isInteractive)}
          className="text-xs"
        >
          <Navigation className="w-3 h-3 mr-1" />
          {isInteractive ? '기본 보기' : '상세 보기'}
        </Button>
      </div>
      
      <div className="space-y-4">
        <div className="relative h-80 bg-gradient-to-br from-blue-50 via-slate-50 to-green-50 rounded-lg overflow-hidden border-2 border-gray-200">
          {/* 세계 지도 배경 (간단한 대륙 윤곽) */}
          <svg width="100%" height="100%" viewBox="0 0 800 400" className="absolute inset-0">
            {/* 배경 그리드 */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1" opacity="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* 대륙 윤곽 (간단화된 형태) */}
            {/* 아시아 */}
            <path d="M 500 80 Q 600 60 700 100 Q 750 150 720 200 Q 650 180 580 160 Q 520 120 500 80 Z" 
                  fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1" opacity="0.6"/>
            {/* 유럽 */}
            <path d="M 380 60 Q 450 50 480 80 Q 460 120 420 110 Q 390 90 380 60 Z" 
                  fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1" opacity="0.6"/>
            {/* 북미 */}
            <path d="M 100 60 Q 200 40 250 80 Q 280 120 240 160 Q 180 140 120 120 Q 80 90 100 60 Z" 
                  fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1" opacity="0.6"/>
            
            {/* 라우팅 경로 */}
            <path
              d={createPath()}
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
              strokeDasharray={isInteractive ? "0" : "8,4"}
              className={isInteractive ? "animate-pulse" : ""}
            />
            
            {/* 화살표 표시 */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
              </marker>
            </defs>
            <path
              d={createPath()}
              stroke="transparent"
              strokeWidth="3"
              fill="none"
              markerEnd="url(#arrowhead)"
            />
            
            {/* IP 위치 마커 */}
            {/* 발신지 */}
            <g>
              <circle 
                cx={sourcePos.x} 
                cy={sourcePos.y} 
                r="8" 
                fill={getStatusColor(sourceIP.status)}
                stroke="white"
                strokeWidth="2"
                className={isInteractive ? "animate-bounce" : ""}
              />
              <text x={sourcePos.x} y={sourcePos.y - 15} textAnchor="middle" 
                    className="text-xs font-medium fill-gray-700">
                발신지
              </text>
            </g>
            
            {/* 경유지 */}
            {relayPositions.map((pos, index) => (
              <g key={index}>
                <circle 
                  cx={pos.x} 
                  cy={pos.y} 
                  r="6" 
                  fill={getStatusColor(relayIPs[index].status)}
                  stroke="white"
                  strokeWidth="2"
                />
                <text x={pos.x} y={pos.y - 12} textAnchor="middle" 
                      className="text-xs font-medium fill-gray-700">
                  경유지
                </text>
              </g>
            ))}
            
            {/* 목적지 */}
            <g>
              <circle 
                cx={destPos.x} 
                cy={destPos.y} 
                r="8" 
                fill={getStatusColor(destIP.status)}
                stroke="white"
                strokeWidth="2"
                className={isInteractive ? "animate-pulse" : ""}
              />
              <text x={destPos.x} y={destPos.y - 15} textAnchor="middle" 
                    className="text-xs font-medium fill-gray-700">
                목적지
              </text>
            </g>
          </svg>
          
          {/* 정보 오버레이 */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs">
            <div className="text-sm font-medium text-gray-900 mb-2">📍 발신지 정보</div>
            <div className="text-xs text-gray-600 space-y-1">
              <div><strong>위치:</strong> {sourceIP.location}</div>
              <div><strong>IP:</strong> {sourceIP.ip}</div>
              <div><strong>상태:</strong> 
                <span className={`ml-1 px-2 py-0.5 rounded text-xs ${
                  sourceIP.status === '위험' ? 'bg-red-100 text-red-800' :
                  sourceIP.status === '주의' ? 'bg-orange-100 text-orange-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {sourceIP.status}
                </span>
              </div>
            </div>
          </div>
          
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs">
            <div className="text-sm font-medium text-gray-900 mb-2">🎯 목적지 정보</div>
            <div className="text-xs text-gray-600 space-y-1">
              <div><strong>위치:</strong> {destIP.location}</div>
              <div><strong>IP:</strong> {destIP.ip}</div>
              <div><strong>상태:</strong> 
                <span className={`ml-1 px-2 py-0.5 rounded text-xs ${
                  destIP.status === '위험' ? 'bg-red-100 text-red-800' :
                  destIP.status === '주의' ? 'bg-orange-100 text-orange-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {destIP.status}
                </span>
              </div>
            </div>
          </div>
          
          {/* 경유지 정보 (있는 경우) */}
          {relayIPs.length > 0 && (
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs">
              <div className="text-sm font-medium text-gray-900 mb-2">🔄 경유지 정보</div>
              <div className="text-xs text-gray-600 space-y-1">
                <div><strong>위치:</strong> {relayIPs[0].location}</div>
                <div><strong>IP:</strong> {relayIPs[0].ip}</div>
                <div><strong>상태:</strong> 
                  <span className={`ml-1 px-2 py-0.5 rounded text-xs ${
                    relayIPs[0].status === '위험' ? 'bg-red-100 text-red-800' :
                    relayIPs[0].status === '주의' ? 'bg-orange-100 text-orange-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {relayIPs[0].status}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* 범례 */}
        <div className="flex justify-center space-x-6 text-xs">
          <div className="flex items-center space-x-1">
            <span className="inline-block w-3 h-3 rounded-full bg-red-500"></span>
            <span>위험</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="inline-block w-3 h-3 rounded-full bg-orange-500"></span>
            <span>주의</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="inline-block w-3 h-3 rounded-full bg-green-500"></span>
            <span>정상</span>
          </div>
        </div>
        
        {/* 경로 요약 */}
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="font-medium mb-3 flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-blue-600" />
            라우팅 경로 요약
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <div className="font-medium text-gray-700">📍 경로 정보</div>
              <div className="text-xs text-gray-600">
                {sourceIP.location} 
                {relayIPs.length > 0 && ` → ${relayIPs[0]?.location}`} 
                → {destIP.location}
              </div>
            </div>
            <div className="space-y-2">
              <div className="font-medium text-gray-700">🌍 총 거리</div>
              <div className="text-xs text-gray-600">약 {calculateDistance()}km</div>
            </div>
            <div className="space-y-2">
              <div className="font-medium text-gray-700">⏱️ 예상 전송 시간</div>
              <div className="text-xs text-gray-600">0.{Math.floor(Math.random() * 50) + 10}초</div>
            </div>
          </div>
          
          {/* 상세 홉 정보 */}
          {isInteractive && (
            <div className="mt-4 pt-4 border-t">
              <div className="font-medium text-gray-700 mb-2">🔗 홉별 상세 정보</div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded text-xs">
                  <span>홉 1: {sourceIP.ip}</span>
                  <span className="text-gray-500">0ms</span>
                </div>
                {relayIPs.map((relay, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded text-xs">
                    <span>홉 {index + 2}: {relay.ip}</span>
                    <span className="text-gray-500">{(index + 1) * 15}ms</span>
                  </div>
                ))}
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded text-xs">
                  <span>홉 {relayIPs.length + 2}: {destIP.ip}</span>
                  <span className="text-gray-500">{(relayIPs.length + 1) * 15 + 5}ms</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm">
        <CheckCircle className="inline-block h-4 w-4 mr-2" />
        이 지도는 자체 구현된 라우팅 시각화로, 외부 API 없이 완전히 작동합니다.
      </div>
    </div>
  )
}

// Main page component
export default function DetailedAnalysisPage({ params }: { params: { caseId: string } }) {
  const [showHeader, setShowHeader] = useState(false)

  // Dynamically select analysis data based on caseId
  const analysisData = mockAnalysisDetails[params.caseId] || mockAnalysisDetails['CASE-2024-001']; // Fallback

  if (!analysisData) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">분석 상세 정보를 찾을 수 없습니다.</h1>
          <p className="text-gray-600">사건 ID: {params.caseId} 에 대한 데이터가 없습니다.</p>
          <Button asChild className="mt-4">
            <Link href="/analysis">분석 결과 목록으로 돌아가기</Link>
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">분석 상세 정보</h1>
            <p className="text-gray-600 mt-1">
              사건 ID: {params.caseId} - {analysisData.emailInfo.subject}
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/analysis">
              목록으로
            </Link>
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* 메일 기본정보 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <span>메일 기본정보</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">발신자</label>
                  <p className="text-sm">{analysisData.emailInfo.from}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">수신자</label>
                  <p className="text-sm">{analysisData.emailInfo.to}</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-600">메일 제목</label>
                  <p className="text-sm">{analysisData.emailInfo.subject}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">발신자 도메인</label>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">{analysisData.emailInfo.senderDomain}</span>
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(analysisData.emailInfo.domainStatus)}
                      <span className="text-xs">{getStatusText(analysisData.emailInfo.domainStatus)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* 이메일 헤더 원본 */}
          <Card>
            <CardHeader>
              <Collapsible open={showHeader} onOpenChange={setShowHeader}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" className="w-full justify-between p-0 h-auto">
                    <CardTitle className="flex items-center space-x-2">
                      <span>이메일 헤더 원본</span>
                    </CardTitle>
                    {showHeader ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="pt-4">
                    <pre className="bg-gray-50 p-4 rounded-lg text-xs overflow-x-auto">
                      {analysisData.headers}
                    </pre>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </CardHeader>
          </Card>
          
          {/* 인증 분석결과 */}
          <Card>
            <CardHeader>
              <CardTitle>인증 분석결과</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <AuthenticationDetail
                  type="SPF"
                  status={analysisData.authentication.spf.status}
                  record={analysisData.authentication.spf.details}
                  explanation={analysisData.authentication.spf.details}
                  recommendation={analysisData.authentication.spf.recommendation}
                />
                <AuthenticationDetail
                  type="DMARC"
                  status={analysisData.authentication.dmarc.status}
                  record={analysisData.authentication.dmarc.details}
                  explanation={analysisData.authentication.dmarc.details}
                  recommendation={analysisData.authentication.dmarc.recommendation}
                />
                <AuthenticationDetail
                  type="DKIM"
                  status={analysisData.authentication.dkim.status}
                  record={analysisData.authentication.dkim.details}
                  explanation={analysisData.authentication.dkim.details}
                  recommendation={analysisData.authentication.dkim.recommendation}
                />
              </div>
            </CardContent>
          </Card>
          
          {/* 추가 분석결과 */}
          <Card>
            <CardHeader>
              <CardTitle>추가 분석결과</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <AdditionalAnalysisDetail
                  title="Return-Path 의심여부"
                  status={analysisData.additionalAnalysis.returnPath.suspicious ? 'suspicious' : 'normal'}
                  actualValue={analysisData.additionalAnalysis.returnPath.actualValue}
                  expectedPattern={analysisData.additionalAnalysis.returnPath.expectedPattern}
                  riskReason={analysisData.additionalAnalysis.returnPath.reason}
                  riskScore={analysisData.additionalAnalysis.returnPath.riskScore}
                />
                <AdditionalAnalysisDetail
                  title="Reply-To 의심여부"
                  status={analysisData.additionalAnalysis.replyTo.suspicious ? 'suspicious' : 'normal'}
                  actualValue={analysisData.additionalAnalysis.replyTo.actualValue}
                  expectedPattern={analysisData.additionalAnalysis.replyTo.expectedPattern}
                  riskReason={analysisData.additionalAnalysis.replyTo.reason}
                  riskScore={analysisData.additionalAnalysis.replyTo.riskScore}
                />
                <AdditionalAnalysisDetail
                  title="최초발신서버 의심여부"
                  status={analysisData.additionalAnalysis.originServer.suspicious ? 'suspicious' : 'normal'}
                  actualValue={analysisData.additionalAnalysis.originServer.actualValue}
                  expectedPattern={analysisData.additionalAnalysis.originServer.expectedPattern}
                  riskReason={analysisData.additionalAnalysis.originServer.reason}
                  riskScore={analysisData.additionalAnalysis.originServer.riskScore}
                />
                <AdditionalAnalysisDetail
                  title="Message-ID 의심여부"
                  status={analysisData.additionalAnalysis.messageId.suspicious ? 'suspicious' : 'normal'}
                  actualValue={analysisData.additionalAnalysis.messageId.actualValue}
                  expectedPattern={analysisData.additionalAnalysis.messageId.expectedPattern}
                  riskReason={analysisData.additionalAnalysis.messageId.reason}
                  riskScore={analysisData.additionalAnalysis.messageId.riskScore}
                />
              </div>
            </CardContent>
          </Card>
          
          {/* 라우팅 정보 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span>라우팅 정보</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <IPAnalysisDetail
                  type="발신지 IP"
                  ip={analysisData.routing.sourceIP.ip}
                  status={analysisData.routing.sourceIP.status}
                  location={analysisData.routing.sourceIP.location}
                  reputation={25}
                  blacklistCount={3}
                  whoisInfo="China Telecom"
                  pastIncidents={["2024-01-10: 피싱 캠페인", "2024-01-05: 스팸 발송"]}
                />
                {analysisData.routing.relayIPs.length > 0 && (
                  <IPAnalysisDetail
                    type="경유지 IP"
                    ip={analysisData.routing.relayIPs[0].ip}
                    status={analysisData.routing.relayIPs[0].status}
                    location={analysisData.routing.relayIPs[0].location}
                    reputation={85}
                    blacklistCount={0}
                    whoisInfo="KT Corporation"
                    pastIncidents={[]}
                  />
                )}
                <IPAnalysisDetail
                  type="목적지 IP"
                  ip={analysisData.routing.destIP.ip}
                  status={analysisData.routing.destIP.status}
                  location={analysisData.routing.destIP.location}
                  reputation={95}
                  blacklistCount={0}
                  whoisInfo="Company Internal Server"
                  pastIncidents={[]}
                />
              </div>
              
              {/* 완전 자체 구현된 지도 */}
              <RouteMap
                sourceIP={analysisData.routing.sourceIP}
                relayIPs={analysisData.routing.relayIPs}
                destIP={analysisData.routing.destIP}
              />
            </CardContent>
          </Card>
          
          {/* 첨부파일 분석 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span>첨부파일 분석</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analysisData.attachments.length > 0 ? (
                  analysisData.attachments.map((attachment: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div>
                            <span className="text-sm font-medium text-gray-600">파일명:</span>
                            <p className="text-sm">{attachment.filename}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-600">크기:</span>
                            <p className="text-sm">{attachment.size}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-600">해시:</span>
                            <p className="text-xs font-mono break-all">{attachment.hash}</p>
                          </div>
                        </div>
                        <div className="flex flex-col justify-end space-y-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full bg-transparent"
                            onClick={() => window.open(attachment.virusTotalUrl, "_blank")}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            VirusTotal에서 보기
                          </Button>
                          <Button variant="outline" size="sm" className="w-full">
                            <Download className="h-4 w-4 mr-1" />
                            다운로드
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500">첨부 파일이 없습니다.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
