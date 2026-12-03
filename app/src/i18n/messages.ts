export type Language = 'ko' | 'en'

export type LinePair = [string, string]

export type Messages = {
  meta: { title: string; description: string }
  nav: {
    homeAria: string
    menuAria: string
    company: string
    products: string
    productsMenuAria: string
    hardware: string
    software: string
    technology: string
    solutions: string
    solutionsMenuAria: string
    solutionsNav: Array<{ id: string; title: string }>
    news: string
    contact: string
    language: string
  }
  home: {
    kicker: string
    title: LinePair
    copy: string
    proofs: [string, string, string]
    cta: string
    note: string
    visualAlt: string
    pillars: {
      kicker: string
      title: LinePair
      intro: string
      more: string
      items: Array<{
        id: string
        number: string
        badge: string
        title: string
        description: string
        metric: string
        imageAlt: string
      }>
    }
  }
  company: {
    title: LinePair
    intro: string
    factoryAlt: string
    values: Array<{ number: string; title: string; description: string; imageAlt: string }>
    vision: {
      kicker: string
      title: LinePair
      intro: string
      stageImageAlt: string
      techLink: string
      threeAny: Array<{ number: string; word: string; title: string; description: string }>
    }
  }
  products: {
    kicker: string
    title: string
    hardware: string
    software: {
      kicker: string
      title: string
      intro: string
      nav: Array<{ id: string; title: string }>
      robot: {
        kicker: string
        title: string
        intro: string
        items: Array<{ title: string; description: string; imageAlt: string }>
      }
      das: {
        kicker: string
        title: string
        intro: string
        items: Array<{ title: string; description: string; imageAlt: string }>
      }
      system: {
        kicker: string
        title: string
        intro: string
        down: string
        up: string
        foot: string
        layers: Array<{
          number: string
          title: string
          items: Array<{ name: string; note: string }>
        }>
      }
    }
    items: Array<{
      id: string
      mark: string
      title: string
      imageAlt: string
      note?: string
      views?: Array<{ label: string; imageAlt: string }>
      specs: Array<{ label: string; value: string }>
    }>
  }
  technology: {
    title: LinePair
    intro: string
    overview: [string, string]
    pillars: [string, string, string]
    architecture: Array<{ title: string; note: string; imageAlt: string }>
    hybrid: {
      kicker: string
      title: string
      copy: string
      imageAlt: string
      points: Array<{ title: string; description: string; example: string }>
      merits: Array<{ title: string; description: string; example: string }>
      cases: Array<{ title: string; description: string }>
    }
    vlnVla: {
      kicker: string
      title: string
      copy: string
      visuals: Array<{ label: string; imageAlt: string }>
      items: Array<{ badge: string; subtitle: string; description: string }>
    }
    das: {
      kicker: string
      title: string
      copy: string
      uiAlt: string
      terminalAlt: string
      points: Array<{ title: string; description: string; example: string }>
      synergies: Array<{ title: string; description: string }>
    }
    diff: {
      kicker: string
      title: string
      intro: string
      items: Array<{ title: string; description: string; imageAlt: string }>
    }
  }
  solutions: {
    title: LinePair
    intro: string
    items: Array<{ number: string; title: string; description: string; imageAlt: string }>
    stat: string
    statAlt: string
    awareness: {
      kicker: string
      title: LinePair
      intro: string
      imageAlt: string
      hardwareLink: string
      metrics: Array<{ label: string; value: string; note: string }>
    }
    robot: {
      kicker: string
      jump: string
      title: LinePair
      intro: string
      imageAlt: string
      loop: Array<{ number: string; title: string; note: string }>
      items: Array<{ title: string; description: string; imageAlt: string; points: string[] }>
    }
    das: {
      kicker: string
      jump: string
      title: LinePair
      intro: string
      uiLabel: string
      terminalLabel: string
      items: Array<{
        code: string
        subtitle: string
        summary: string
        uiAlt: string
        terminalAlt: string
        points: string[]
      }>
      highlights: Array<{ label: string; value: string; note: string }>
      supply: {
        kicker: string
        title: string
        intro: string
        note: string
        groups: Array<{
          kind: string
          items: Array<{ pattern: string; scope: string; featured?: boolean }>
        }>
      }
    }
  }
  news: {
    kicker: string
    title: string
    intro: string
    write: string
    writeTitle: string
    writeIntro: string
    loading: string
    empty: string
    missing: string
    back: string
    remove: string
    confirmDelete: string
    required: string
    forbidden: string
    loginTitle: string
    loginIntro: string
    password: string
    loginSubmit: string
    loginError: string
    logout: string
    relatedKicker: string
    related: string
    columns: { no: string; category: string; title: string; date: string }
    categories: { notice: string; news: string; media: string }
    form: {
      category: string
      date: string
      title: string
      titleEn: string
      body: string
      bodyEn: string
      submit: string
      cancel: string
      media: string
      mediaHint: string
      mediaUrl: string
      mediaCaption: string
      mediaAdd: string
      mediaFile: string
      mediaRemove: string
      mediaInvalid: string
      mediaError: string
    }
  }
  contact: {
    kicker: string
    title: LinePair
    copy: string
    visualAlt: string
    copyEmail: string
    copiedEmail: string
    topicLabel: string
    topics: Array<{ id: string; label: string; subject: string }>
    related: Array<{ title: string; imageAlt: string }>
  }
  footer: {
    tagline: string
    copyright: string
    sortingLink: string
    ctaBand: {
      kicker: string
      title: string
      button: string
    }
  }
  lightbox: {
    zoomHint: string
    close: string
  }
}

export const messages: Record<Language, Messages> = {
  ko: {
    meta: {
      title: '오아식스 | AI 공간 지능 · 공간 인식 · 공간 실행 · 공간 분류',
      description: '실시간으로 공간을 인식하고, 자율주행로봇을 이용하여 공간을 실행하며, AX 기반으로 공간을 분류하는 Total Solution — (주)오아식스',
    },
    nav: {
      homeAria: 'OAXIS 홈',
      menuAria: '주요 메뉴',
      company: '회사소개',
      products: '제품',
      productsMenuAria: '제품 목록',
      hardware: 'Hardware',
      software: 'Software',
      technology: '기술',
      solutions: '솔루션',
      solutionsMenuAria: '솔루션 목록',
      solutionsNav: [
        { id: 'awareness', title: '공간 인식 (RTLS)' },
        { id: 'robot', title: '공간 실행 (ROBOT)' },
        { id: 'das', title: '공간 분류 (DAS)' },
        { id: 'industries', title: '적용 산업' },
      ],
      news: '소식',
      contact: '파트너십 문의',
      language: '언어 선택',
    },
    home: {
      kicker: 'AI Spatial Awareness · Execution · Sorting',
      title: ['공간을 읽고,', '운영을 바꿉니다.'],
      copy: '실시간으로 공간을 인식하고, 자율주행로봇으로 공간을 실행하며, AX 기반으로 공간을 분류하는 Total Solution을 제공합니다.',
      proofs: ['공간 인식 · RTLS', '공간 실행 · ROBOT', '공간 분류 · DAS'],
      cta: '플랫폼 살펴보기',
      note: 'OAXIS / SPATIAL AWARENESS · EXECUTION · SORTING',
      visualAlt: '공간이 민트색 동선으로 읽히며 사람과 자산의 흐름이 가시화된 현장',
      pillars: {
        kicker: 'TOTAL SOLUTION · 3 PILLARS',
        title: ['인식하고, 실행하고,', '분류까지 하나로.'],
        intro:
          '실시간 공간 인식(RTLS)을 기반으로 자율주행로봇 공간 실행(ROBOT)과 AX 기반 공간 분류(DAS)를 하나의 플랫폼으로 연결합니다.',
        more: '자세히 보기 →',
        items: [
          {
            id: 'awareness',
            number: '01',
            badge: 'SPATIAL AWARENESS · RTLS',
            title: '공간 인식',
            description:
              '10cm급 UWB 식별 측위와 60GHz 레이더 비식별 추적을 결합해 사람·자산·재고의 흐름을 사각 없이 파악합니다.',
            metric: '10cm 정밀 측위 · 10,000+ 관제',
            imageAlt: '식별 객체와 비식별 대상이 한 공간에서 함께 추적되는 하이브리드 현장',
          },
          {
            id: 'robot',
            number: '02',
            badge: 'SPATIAL EXECUTION · ROBOT',
            title: '공간 실행',
            description:
              '보정된 현재 좌표를 목적지로 전달해 Spatial Cart와 Robot IMS가 픽업·운반 미션을 자율 실행합니다.',
            metric: '동적 목적지 · AMR 자율 이송',
            imageAlt: 'AMR의 UWB 위치 추적과 이동·고정 자산에 부착된 UWB 태그를 보여주는 물류센터 장면',
          },
          {
            id: 'das',
            number: '03',
            badge: 'SPATIAL SORTING · DAS',
            title: '공간 분류',
            description:
              '하나의 관제 UI와 현장 슬롯 단말로 분배(DAS)·피킹(DPS)·반품(RETURN)을 모드 전환하며 통합 운영합니다.',
            metric: '오피킹률 95%↓ · 3모드 통합',
            imageAlt: 'DAS · DPS · RETURN 작업을 통합 관리하는 DAS Server 관제 UI 화면',
          },
        ],
      },
    },
    company: {
      title: ['현장의 모든 흐름을', '하나의 언어로 연결합니다.'],
      intro: '(주)오아식스는 공간 인식·공간 실행·공간 분류를 하나로 연결하는 AI 공간 지능 플랫폼 전문 기업입니다.',
      factoryAlt: '창고 현장을 바라보며 실시간 위치 지도를 관제하는 오아식스 관제실',
      values: [
        {
          number: '01 — PRECISION',
          title: 'cm급 초정밀 위치 추적',
          description: 'AI 딥러닝 보정으로 난반사 환경에서도 10cm 정밀도를 확보합니다.',
          imageAlt: '창고 자산에 부착된 태그와 cm급 위치 좌표 오버레이',
        },
        {
          number: '02 — EFFICIENCY',
          title: '원스톱 하이브리드 인프라',
          description: '통합 인프라로 구축 및 유지 비용을 40% 절감합니다.',
          imageAlt: '천장 앵커와 통합 게이트웨이로 구성된 하이브리드 인프라',
        },
        {
          number: '03 — INTELLIGENCE',
          title: 'AI 공간 지능화',
          description: '실시간 3D 연산과 최적 동선 도출로 현장 효율을 극대화합니다.',
          imageAlt: 'AI가 도출한 최적 동선을 따라 이동하는 물류 로봇',
        },
      ],
      vision: {
        kicker: 'TRIPLE ANY VISION',
        title: ['Triple Any 자율 운영으로', '공간 지능을 확장합니다.'],
        intro:
          'Triple Any는 공간 인식·공간 실행·공간 분류를 아우르는 개념입니다. 장소와 작업 의도를 함께 해석해 지정 장소나 임의의 장소로 자율 이동·작업하고, 필요한 시기에 맞추어 분류와 실행까지 자율적으로 수행합니다.',
        stageImageAlt: '자율주행 모바일 매니퓰레이터가 경로를 따라 이동 카트로 접근해 부품을 수거하는 Triple Any 운용 장면',
        techLink: 'VLN · VLA 자율 실행 기술 보기 →',
        threeAny: [
          {
            number: '01',
            word: 'Anywhere',
            title: '지정 장소와 임의의 장소',
            description: '공간 인식을 바탕으로 등록된 목적지뿐 아니라 현장의 임의의 위치로도 자율 이동합니다.',
          },
          {
            number: '02',
            word: 'Anything',
            title: '요청 작업을 자율 실행·분류',
            description: '작업 의도를 해석해 수거·이송·하역부터 현장 분류·검수까지 자율적으로 수행합니다.',
          },
          {
            number: '03',
            word: 'Anytime',
            title: '필요한 시기에 맞춘 자율 운영',
            description: '호출·예약·현장 수요 시점에 맞추어 상태와 안전을 확인한 뒤 분류와 실행을 적시에 수행합니다.',
          },
        ],
      },
    },
    products: {
      kicker: 'HARDWARE SPECS',
      title: '하드웨어 상세 사양 및 주요 명세',
      hardware: 'Hardware',
      software: {
        kicker: 'SOFTWARE',
        title: '위치에서 미션, 분류까지',
        intro: '시스템 구성이 업무 지시·현장 위치·분류를 잇고, Robot IMS와 DAS 소프트웨어가 차량·피킹·분배·반품 작업을 운영합니다.',
        nav: [
          { id: 'software-system', title: 'System Architecture' },
          { id: 'software-robot', title: '공간 실행 (Robot IMS)' },
          { id: 'software-das', title: '공간 분류 (DAS Software)' },
        ],
        system: {
          kicker: 'SYSTEM ARCHITECTURE',
          title: '공간 인식 · 실행 · 분류 통합 아키텍처',
          intro: 'REST API · MQTT · SSE로 네 계층을 연결합니다. 업무 지시·미션·분배는 아래로, 위치·상태·분류 실적은 위로 흐릅니다.',
          down: '지시 · 미션 · 분배 ↓',
          up: '↑ 위치 · 상태 · 실적',
          foot: '',
          layers: [
            {
              number: '04',
              title: 'BUSINESS SYSTEMS',
              items: [
                { name: 'MES', note: '생산 지시 · 실적' },
                { name: 'WMS', note: '재고 · 위치 · 출고' },
                { name: 'POS · ORDER', note: '주문 · 결제 · 픽업' },
                { name: 'OPERATOR', note: '운영 정책 · 모니터링' },
              ],
            },
            {
              number: '03',
              title: 'APP & DATA',
              items: [
                { name: 'LOCKER FRONTEND', note: '픽업 UX' },
                { name: 'DAS SERVER', note: 'DAS · DPS · RETURN 관제' },
                { name: 'CENTRAL SERVER', note: '비즈니스 로직' },
                { name: 'BACKEND MANAGER', note: '관리 콘솔 · API' },
                { name: 'MONGODB', note: '위치 로그 · 속성' },
                { name: 'REDIS · ZK · ZMQ', note: '상태 · 이벤트' },
              ],
            },
            {
              number: '02',
              title: 'RTLS & API',
              items: [
                { name: 'API LAYER', note: 'API Gateway · Flask API' },
                { name: 'MESSAGE & RTLS', note: 'RTLS Broker · Socket Daemon' },
                { name: 'DAS INTERFACE', note: '셀 배분 · 점등 · 바코드 연동' },
                { name: 'REALTIME STREAM', note: 'SSE · Bridge/Codec · Web Tracker' },
              ],
            },
            {
              number: '01',
              title: 'EDGE & FIELD',
              items: [
                { name: 'SPATIAL GATEWAY', note: '현장 신호 수집' },
                { name: 'SPATIAL TAG', note: '위치 신호 송신' },
                { name: 'SPATIAL ANCHOR', note: '위치 기준점' },
                { name: 'SPATIAL CART (AMR)', note: '미션 실행 · AMR 키오스크' },
                { name: 'DAS · DASHBOARD · SIGNAGE', note: '슬롯 표시 · 바코드 · LED · Contents' },
              ],
            },
          ],
        },
        robot: {
          kicker: 'SPATIAL EXECUTION · ROBOT SOFTWARE',
          title: '위치 좌표를 로봇 미션으로 넘깁니다.',
          intro:
            'Robot IMS가 차량·미션·이력을 한 화면에서 운영하고, AMR 키오스크가 현장에서 픽업·추가·빼기를 마무리합니다.',
          items: [
            {
              title: 'Robot IMS',
              description:
                '설비·경로·AMR 위치를 확인하고, Fleet 연결·운행·배터리를 모니터링합니다. 대상과 목적지를 지정해 미션을 전달하고, 진행·완료·예외를 이력으로 남깁니다. 관제는 오아식스가, 주행과 안전 제어는 Fleet Manager가 맡습니다.',
              imageAlt: 'AMR 위치와 운송 오더를 함께 보는 Robot IMS 관제 화면',
            },
            {
              title: 'AMR 키오스크',
              description:
                '픽업·추가·빼기를 로봇 화면에서 순서대로 마무리합니다. LED가 대상 카트를 표시하고, 수량을 확인한 뒤 작업을 완료합니다. 현장 피킹의 오피킹률을 95% 이상 줄입니다.',
              imageAlt: '픽업·추가·빼기 단계와 이동 경로가 표시된 AMR 키오스크',
            },
          ],
        },
        das: {
          kicker: 'SPATIAL SORTING · DAS SOFTWARE',
          title: '분배·피킹·반품을 하나의 통합 소프트웨어로 운영합니다.',
          intro:
            '단일 DAS Server 관제 UI에서 작업 모드만 전환해 DAS(분배)·DPS(피킹)·RETURN(반품)을 통합 관리하고, 현장 슬롯 단말과 AMR 키오스크를 실시간 동기화합니다.',
          items: [
            {
              title: 'DAS Server (DAS · DPS · RETURN 통합)',
              description:
                'B2B 매장 출고 분배(DAS), B2C 배치 피킹(DPS), 반품 검수·재분류(RETURN)를 별도 시스템 없이 하나의 관제 UI와 현장 슬롯 단말로 운영합니다. LED 색상·바코드 검수와 실시간 진행률 관리로 오피킹률을 95% 이상 줄입니다.',
              imageAlt: 'DAS · DPS · RETURN 작업을 통합 관리하는 DAS Server 관제 UI 화면',
            },
          ],
        },
      },
      items: [
        {
          id: 'anchor',
          mark: 'A',
          title: 'Spatial Anchor',
          imageAlt: '안테나가 있는 Spatial Anchor 게이트웨이',
          specs: [
            { label: '무선 규격', value: 'UWB (IEEE 802.15.4z), 2.4GHz (IEEE 802.15.4), 60GHz FMCW RADAR' },
            { label: '통신 범위', value: '반경 50m 이상' },
            { label: '전원 방식', value: 'PoE / DC 12V' },
            { label: '설치 형태', value: '천장 / 벽면' },
          ],
        },
        {
          id: 'tag',
          mark: 'T',
          title: 'Spatial Tag',
          imageAlt: '생산품명·공정·수량·작업지시·담당자가 표시된 4색 Spatial Tag E-paper',
          specs: [
            { label: '측위 정밀도', value: '10cm 이내' },
            { label: '디스플레이', value: '4.2" 4색 E-paper (흑·백·적·황)' },
            { label: '배터리 수명', value: 'AI 슬립 모드 3년+' },
            { label: '부가 기능', value: 'USB 인터페이스, 다기능버튼, 멀티칼라 LED' },
          ],
        },
        {
          id: 'dashboard',
          mark: 'D',
          title: 'Spatial Dashboard',
          imageAlt: '3D 공간 지도를 표시하는 Spatial Dashboard',
          specs: [
            { label: '해상도/화면', value: 'Wide Stripe LCD /w touch' },
            { label: '인터페이스', value: 'Ethernet / Wi-Fi' },
            { label: '구동 기능', value: '3D 지도, 태그 제어' },
            { label: '장착 환경', value: '선반/랙 전면 설치' },
          ],
        },
        {
          id: 'cart',
          mark: 'C',
          title: 'Spatial Cart',
          imageAlt: '디스플레이 포스트가 올라간 OAXIS Spatial Cart',
          note: '디자인은 상황에 따라 변경될 수 있습니다.',
          views: [
            { label: '표준형', imageAlt: '디스플레이 포스트가 없는 OAXIS Spatial Cart 표준형' },
            { label: 'Display Post 확장형', imageAlt: '디스플레이 포스트가 올라간 OAXIS Spatial Cart 확장형' },
          ],
          specs: [
            { label: '모델 · 형태', value: '표준형 · Display Post 확장형' },
            { label: '크기 · 회전', value: '780 × 506 × 270mm / 회전 직경 840mm' },
            { label: '하중 · 리프트', value: '최대 300kg, Lift optional' },
            { label: '속도 · 정밀도', value: '최대 1.5m/s, 만재 1.2m/s / 도착 ±40mm·2°, 말단 ±10mm·1°' },
            { label: '주행 · 센서', value: 'Laser SLAM, Visual SLAM 옵션 / Depth Camera' },
            { label: '배터리 · 운용', value: 'LFP 24V 30Ah / 무부하 12h, 일반 운용 4.5h / 30→80% 약 2h' },
            { label: '통신', value: '4G · Wi-Fi · LoRa · Bluetooth' },
          ],
        },
      ],
    },
    technology: {
      title: ['엣지부터 클라우드까지,', '운영 아키텍처를 설계합니다.'],
      intro: '현장의 데이터를 모으고, 해석하고, 바로 실행할 수 있는 하나의 플랫폼입니다.',
      overview: [
        '실시간 위치 측위 시스템(RTLS)은 태그·앵커·레이더 하드웨어, 좌표를 산출하고 시각화하는 소프트웨어, 그리고 현장 인프라가 하나의 체계로 동작할 때 완성됩니다. 오아식스는 이 세 요소를 자체 기술로 설계·연동합니다. 식별이 필요한 대상에는 태그를 부착하고, 태그가 없는 대상은 고성능 레이더로 추적하며, 주요 지점에 Spatial Anchor를 배치하면 신호 송수신부터 좌표 계산·화면 표시까지 자사 스택 안에서 처리됩니다.',
        '핵심은 초광대역(UWB) 기반의 정밀 측위와 고성능 레이더를 결합한 Hybrid Spatial Engine입니다. UWB가 태그를 식별해 cm급 좌표를 내고, 레이더가 태그가 없는 대상을 실시간으로 추적합니다. 다중 Spatial Anchor 시각 동기와 오차 보정을 적용해 실내에서도 식별·비식별 객체를 하나의 공간으로 안정적으로 제공합니다.',
      ],
      pillars: ['Hardware', 'Software', 'Infrastructure'],
      architecture: [
        { title: 'EDGE SERVER', note: '정제 · 연산', imageAlt: '현장 데이터를 정제하고 연산하는 엣지 서버' },
        { title: 'AI CORE', note: '보정 · 하이브리드 탐지', imageAlt: '위치 보정과 식별·비식별 객체를 계산하는 AI 코어' },
        { title: 'MIDDLEWARE', note: 'WMS · MES · AMR · DAS 연동', imageAlt: 'WMS·MES·ERP·AMR·DAS와 연동하는 미들웨어' },
        { title: 'ADAPTIVE CLOUD', note: '3D 공간 연산', imageAlt: '3D 공간 연산을 수행하는 어댑티브 클라우드' },
      ],
      hybrid: {
        kicker: 'HYBRID SPATIAL ENGINE',
        title: '식별·비식별 인식부터 DAS 분류까지 하나의 공간으로 연결합니다.',
        copy: '일반 RTLS는 태그가 있는 대상만 봅니다. Hybrid Spatial Engine은 UWB 식별 측위, 60GHz 고성능 레이더 추적, 그리고 DAS·DPS·RETURN 통합 분류 기술을 하나의 공간 모델로 결합합니다. RTLS·ROBOT·DAS 이종 기술을 한 시각으로 맞춰 탐색부터 로봇 이송, 현장 분배·피킹·반품까지 운영 시너지를 만듭니다.',
        imageAlt: '식별 객체와 비식별 대상이 한 공간에서 함께 추적되는 하이브리드 현장',
        points: [
          {
            title: 'UWB 식별 측위',
            description:
              'Spatial Tag를 부착한 사람·자산·재고를 ID와 함께 읽고, DL TDoA로 cm급 실시간 좌표를 냅니다. 작업 지시, 이력, 권한, 자산 관리처럼 “누구·무엇”이 필요한 대상에 씁니다.',
            example: '예: 물류 피킹 작업자·셀 재고, 제조 재공품·공정 대차, 매장 고가 상품·병원 의료기기를 이름과 좌표로 표시합니다.',
          },
          {
            title: '고성능 레이더 추적',
            description:
              '태그가 없는 사람·설비·이동체도 60GHz FMCW 레이더로 탐지·추적합니다. 신원을 묻지 않고 위치와 움직임만 읽어, 태그를 붙일 수 없거나 붙일 필요가 없는 대상을 놓치지 않습니다.',
            example: '예: 창고 방문객, 라인 통과 인원, 매장 고객·병원 보호자처럼 태그 없는 동선을 궤적으로 실시간 추적합니다.',
          },
          {
            title: 'DAS · DPS · RETURN 통합 분류',
            description:
              '분배(DAS)·피킹(DPS)·반품(RETURN) 솔루션을 하나의 관제 UI와 슬롯 단말 체계로 통합 관리합니다. RTLS 위치 탐색과 ROBOT(AMR) 운반 등 이종 기술과 결합해 탐색→픽업→분류 시너지를 극대화합니다.',
            example: '예: UWB로 찾고 AMR이 운반한 상품을 단일 DAS 플랫폼에서 분배·피킹·반품까지 즉시 처리합니다.',
          },
        ],
        merits: [
          {
            title: '빈 공간 없는 가시화',
            description: '태그가 없는 대상까지 레이더로 읽어, 식별·비식별 흐름을 한 지도에서 봅니다. 태그 전용 RTLS가 놓치는 사각을 현장 유형과 관계없이 줄입니다.',
            example: '예: 피킹 통로, 공정 통로, 매장 통로·병동 복도에 태그 없는 사람이 들어와도 혼잡·충돌 구간으로 표시됩니다.',
          },
          {
            title: '이종 기술(RTLS·ROBOT·DAS) 결합 시너지',
            description: 'UWB 좌표, 레이더 궤적, AMR 미션, DAS 분류 실적을 하나의 운영 화면으로 융합합니다. 서로 다른 기술이 실시간으로 맞물려 대기·병목·오분류를 동시에 줄입니다.',
            example: '예: 위치 탐색(RTLS) → 자율 픽업·운반(ROBOT) → LED·바코드 분류(DAS)가 끊김 없이 이어집니다.',
          },
          {
            title: 'DAS · DPS · RETURN 단일 통합 관리',
            description: '별도 시스템을 각각 구축하지 않고 분배·피킹·반품을 하나의 서버와 단말로 운영합니다. 현장 작업 모드만 전환해 구축 비용과 운영 복잡도를 낮춥니다.',
            example: '예: 오전 B2B 출고는 DAS, 오후 B2C 배치 피킹은 DPS, 반품 검수·재입고는 RETURN으로 전환 운영합니다.',
          },
        ],
        cases: [
          {
            title: '스마트 물류 & 풀필먼트',
            description: '셀 재고·작업자는 UWB로 식별하고 비식별 동선은 레이더로 추적하며, AMR 운반과 DAS·DPS 분배·피킹을 결합해 병목과 오피킹을 동시에 줄입니다.',
          },
          {
            title: '스마트 제조 & 공정 관리',
            description: '재공품·대차·작업자는 태그로 공정을 따라가고 라인 통과 인원은 레이더로 읽어 AGV/AMR 교차를 방지하며, 자재 공급과 공정 간 분배까지 연동합니다.',
          },
          {
            title: '스마트 리테일 & 헬스케어',
            description: '매장 재고 분류·RETURN 반품 처리와 고가 상품·의료기기 식별, 고객·보호자 동선 추적을 하나의 공간 플랫폼에서 통합 운영합니다.',
          },
        ],
      },
      vlnVla: {
        kicker: 'SPATIAL EXECUTION · VLN · VLA',
        title: '자연어 명령을 자율 이동과 현장 작업으로 실행합니다.',
        copy: '생성형 AI 기반 VLN으로 자연어 목적지를 탐색하고, VLA로 현장 환경에 맞는 조작·하역·알림 행동을 생성합니다. 이해와 계획은 서버가, 지연에 민감한 실시간 인지·제어는 로봇 엣지가 분담합니다.',
        visuals: [
          {
            label: 'VLN · VLA 3D 시맨틱 탐색 및 자율 작업',
            imageAlt: '밝은 스마트 물류창고에서 OAXIS 자율주행 매니퓰레이터가 민트색 경로를 따라 장애물을 우회하고 대상 박스를 조작하는 장면',
          },
          {
            label: '자연어 AI 지시 → 미션 자동 생성',
            imageAlt: '자연어 음성 명령으로 출발지와 도착지 운송 계획을 자동 생성하는 OAXIS AI 지시 화면',
          },
        ],
        items: [
          {
            badge: 'VLN',
            subtitle: 'Vision → Language → Navigation',
            description: '자연어 명령과 3D 시맨틱 맵으로 목적지를 탐색합니다.',
          },
          {
            badge: 'VLA',
            subtitle: 'Vision → Language → Action',
            description: '현장 환경과 지시를 해석해 이동·하역·알림을 실행합니다.',
          },
          {
            badge: 'SERVER · EDGE',
            subtitle: '서버 이해·계획 / 엣지 인지·제어',
            description: '서버가 계획을 세우고, 로봇 엣지가 실시간 주행·안전을 제어합니다.',
          },
        ],
      },
      das: {
        kicker: 'SPATIAL SORTING · DAS ENGINE',
        title: '측위·로봇 실행을 현장 분류·검수까지 연결합니다.',
        copy: '실시간 위치와 로봇 이송이 끝나면 현장의 분배·피킹·반품이 이어집니다. 오아식스의 DAS 실행 엔진은 REST API·MQTT·SSE로 WMS·MES·AMR 키오스크와 동기화되어 슬롯 단말 표시, LED·바코드 검수, 예외 차단까지 하나의 기술 스택으로 처리합니다.',
        uiAlt: '분배·피킹·반품 작업을 실시간으로 제어하는 DAS Server 관제 화면',
        terminalAlt: '슬롯별 분배 수량과 완료 색상을 표시하는 DAS 현장 단말 화면',
        points: [
          {
            title: '한 화면 지시 · 실시간 동기화',
            description:
              '출발·도착, 진행 단계, 품목·수량을 관제 UI와 현장 슬롯 단말에 동시에 표시합니다. RTLS 위치·AMR 미션 상태와 실시간으로 맞물려 작업 지시와 실적이 누락 없이 기록됩니다.',
            example: '예: B2B 매장별 분배 수량과 진행률이 관제 UI·슬롯 단말·AMR 키오스크에 즉시 동기화됩니다.',
          },
          {
            title: 'LED · 바코드 이중 검수',
            description:
              '슬롯 색상·LED 안내와 바코드 스캔으로 대상 품목과 수량을 이중 확인합니다. 작업자가 직관적으로 대상 셀을 식별해 오피킹률을 95% 이상 줄입니다.',
            example: '예: 바코드 스캔 즉시 해당 목적지 슬롯이 점등되고, 수량 확인 후 완료 색상으로 전환됩니다.',
          },
          {
            title: '예외 즉시 대응 · 3모드 통합 엔진',
            description:
              '수동 입력·문제 보고와 확인 전 출발 금지 로직으로 현장 오류를 사전 차단합니다. 단일 엔진에서 DAS(분배)·DPS(피킹)·RETURN(반품) 모드를 현장 조건에 맞게 전환 운영합니다.',
            example: '예: B2B 출고는 DAS, B2C 배치 피킹은 DPS, 반품 검수·재분류는 RETURN 모드로 동일 단말에서 처리합니다.',
          },
        ],
        synergies: [
          {
            title: 'DAS · DPS · RETURN 통합 관리',
            description: '분배·피킹·반품 3가지 솔루션을 별도 구축하지 않고 하나의 관제 UI와 현장 단말 체계에서 통합 운영합니다.',
          },
          {
            title: 'RTLS × DAS 결합 시너지',
            description: 'UWB 실시간 위치 탐색과 Tag 점등 안내를 DAS 슬롯 분배·피킹과 연결해 재고 탐색 시간을 크게 줄입니다.',
          },
          {
            title: 'ROBOT(AMR) × DAS 결합 시너지',
            description: 'AMR 자율 픽업·운반과 AMR 키오스크·DAS 단말을 연동해 탐색→이송→분류까지 끊김 없는 자동화 흐름을 완성합니다.',
          },
        ],
      },
      diff: {
        kicker: 'Differentiation',
        title: '차별화',
        intro: '비콘·RFID 및 태그 전용 UWB RTLS 대비 오아식스만의 세 가지 경쟁 우위. 식별은 UWB로, 비식별 실시간 추적은 고성능 레이더로, 현장 실행은 AMR·DAS로 완성합니다.',
        items: [
          {
            title: '정밀도 · NLOS 대응',
            description:
              '비콘/RFID는 존(zone) 단위 인식에 머물고, 일반 UWB는 철제 난반사 환경에서 오차가 커집니다. 오아식스는 AI 딥러닝 신호 보정을 더해 가혹한 현장에서도 10cm급 정밀도를 유지합니다.',
            imageAlt: '창고 통로에서 10cm급 위치 핀이 표시된 정밀 측위 장면',
          },
          {
            title: '원스톱 통합 공급',
            description:
              '측위 하드웨어, 로봇 관제, 분류 소프트웨어를 서로 다른 벤더에서 조합하면 연동 비용과 책임 소재 문제가 생깁니다. 앵커·태그·디스플레이·DAS 단말·AI 플랫폼을 단일 아키텍처로 공급해 구축과 유지 부담을 줄입니다.',
            imageAlt: '앵커·태그·디스플레이가 하나의 플랫폼으로 연결된 구성',
          },
          {
            title: '현장 표시 · 실행 연결',
            description:
              '대부분의 RTLS는 위치를 관제 화면에만 보여줍니다. Spatial Tag, Spatial Dashboard, DAS 단말이 현장에서 직접 작업 지시·분류 수량·점등 제어를 수행해 위치 데이터가 곧바로 실행으로 이어집니다.',
            imageAlt: '선반의 E-paper 태그와 Spatial Dashboard로 작업 지시를 확인하는 현장',
          },
        ],
      },
    },
    solutions: {
      title: ['데이터가 필요한', '모든 현장에 적용됩니다.'],
      intro: '정밀한 위치 데이터로 병목을 발견하고, 더 나은 다음 행동을 제안합니다.',
      items: [
        {
          number: '01',
          title: '스마트 물류 & 풀필먼트',
          description: '고밀도 셀 창고 추적, 피킹 동선 최적화 및 DAS·DPS 분류 연동',
          imageAlt: '고밀도 셀 창고에서 피킹 동선이 표시된 스마트 물류 현장',
        },
        {
          number: '02',
          title: '스마트 제조 & 공정 관리',
          description: '재공품 추적과 AGV/AMR 연동으로 병목 방지',
          imageAlt: 'AGV가 재공품을 이송하는 스마트 제조 공정',
        },
        {
          number: '03',
          title: '스마트 리테일 & 헬스케어',
          description: '고객 동선·의료기기 실시간 관리 및 매장 재고·RETURN 반품 분류',
          imageAlt: '매장 고객 동선과 병원 의료기기를 함께 관제하는 현장',
        },
      ],
      stat: '태그 동시 관제와 실시간 업데이트로 더 빠른 의사결정을 지원합니다.',
      statAlt: '수천 개 태그를 동시에 관제하는 실시간 관제 화면',
      awareness: {
        kicker: 'SPATIAL AWARENESS · RTLS',
        title: ['식별과 비식별을', '하나의 공간으로 읽습니다.'],
        intro:
          'UWB 정밀 측위와 60GHz 고성능 레이더를 결합한 Hybrid Spatial Engine으로 이동·고정 자산부터 태그 없는 동선까지 실시간 파악하고, Spatial Tag·Dashboard로 현장에 즉시 표시합니다.',
        imageAlt: '식별 객체와 비식별 대상이 한 공간에서 함께 추적되는 하이브리드 현장',
        hardwareLink: 'Spatial Anchor · Tag · Dashboard 상세 사양 보기 →',
        metrics: [
          { label: 'UWB IDENTITY', value: '10cm급 정밀 측위', note: 'AI 딥러닝 NLOS 보정으로 철제 난반사 환경 대응' },
          { label: '60GHz RADAR', value: '비식별 실시간 추적', note: '태그 없는 방문객·보행자·팔레트 동선까지 사각 해소' },
          { label: 'LIVE FUSION', value: '10,000+ 동시 관제', note: '실시간 좌표를 로봇 미션과 현장 분류로 즉시 연동' },
        ],
      },
      robot: {
        kicker: 'SPATIAL EXECUTION · ROBOT',
        jump: '공간 실행 솔루션 보기',
        title: ['찾기, 이동, 확인을', '하나의 흐름으로.'],
        intro:
          '공간 인식(RTLS)이 대상을 찾고, 공간 실행(ROBOT)이 이동·픽업·운반을 수행합니다. 고정 좌표가 아니라 자산의 현재 위치가 AMR의 목적지와 작업 지시가 됩니다.',
        imageAlt: 'AMR의 UWB 위치 추적과 이동·고정 자산에 부착된 UWB 태그를 보여주는 물류센터 장면',
        loop: [
          { number: '01', title: '업무 요청', note: 'WMS·MES에서 작업과 대상을 지정' },
          { number: '02', title: '현재 위치', note: 'Tag·Anchor가 자산 좌표와 상태를 수집' },
          { number: '03', title: '동적 미션', note: 'AI Core가 현재 좌표로 목적지를 설정' },
          { number: '04', title: '탐색·운반', note: 'AMR이 대상을 확인하고 픽업·이송' },
          { number: '05', title: '분류·결과 통합', note: '분류·분배·반품 결과를 관제와 이력에 반영' },
        ],
        items: [
          {
            title: 'Spatial Cart',
            description:
              'UWB로 AMR과 이동·고정 자산의 위치를 추적해 픽업 대상을 찾습니다. 주행은 Laser SLAM이 맡고, Spatial Tag 화면과 LED로 작업자와 로봇이 같은 대상을 확인합니다.',
            imageAlt: '장애물과 경로를 인식하며 창고를 주행하는 OAXIS AMR',
            points: [
              '780 × 506 × 270mm · 회전 직경 840mm',
              '최대 300kg · 리프트 선택',
              '주행 최대 1.5m/s · Laser SLAM',
              '표준형 · Display Post 확장형',
            ],
          },
          {
            title: 'Robot IMS',
            description:
              '설비·경로·AMR 위치를 한 화면에서 보고, Fleet 상태와 배터리, 미션 배정, 실행 이력을 함께 운영합니다.',
            imageAlt: 'AMR 위치와 운송 오더를 함께 보는 Robot IMS 관제 화면',
            points: ['공간·차량 관제', 'Fleet 연결·운행·배터리', '대상·목적지 미션 배정', '진행·완료·예외 이력'],
          },
          {
            title: 'AMR 키오스크',
            description:
              '픽업·추가·빼기를 로봇 화면에서 마무리합니다. LED로 대상 카트를 표시해 현장에서 피킹 대상을 바로 확인합니다.',
            imageAlt: '픽업·추가·빼기 단계와 이동 경로가 표시된 AMR 키오스크',
            points: ['피킹·분배 원스톱', 'LED로 대상 카트 표시', '수량 확인 후 추가·빼기 완료', '오피킹률 95% 이상 감소'],
          },
        ],
      },
      das: {
        kicker: 'SPATIAL SORTING · DAS',
        jump: '공간 분류 솔루션 보기',
        title: ['분배·피킹·반품을', '한 화면과 단말로.'],
        intro:
          'AMR 키오스크와 연동되는 관제 UI·현장 단말로 분배(DAS)·피킹(DPS)·반품(RETURN)을 처리합니다. 위치 탐색과 로봇 픽업에 이어 현장 분류까지 하나의 흐름으로 연결합니다.',
        uiLabel: '관제 UI',
        terminalLabel: '현장 단말',
        items: [
          {
            code: 'DAS',
            subtitle: '분배 지원',
            summary: 'B2B 매장·목적지별 출고 수량을 슬롯 단말과 색상으로 안내해 빠르고 정확하게 분배합니다.',
            uiAlt: 'B2B 매장 출고 작업과 셀 분배 상태를 관리하는 DAS 관제 UI 화면',
            terminalAlt: '목적지 슬롯별 분배 수량과 상태 색상을 표시하는 DAS 현장 단말 화면',
            points: [
              '목적지(슬롯)별 분배 수량 표시',
              '색상으로 분배 대상·완료 구분',
              '관제 UI에서 분배 작업 지시·진행 관리',
            ],
          },
          {
            code: 'DPS',
            subtitle: '피킹 지원',
            summary: 'B2C 배치 주문의 피킹 위치와 품명·수량을 직관적으로 표시하고, 완료 처리 후 다음 작업으로 이어집니다.',
            uiAlt: 'B2C 출고 피킹 작업과 배치별 진행률을 관리하는 DPS 관제 UI 화면',
            terminalAlt: '피킹 슬롯별 상품 이미지와 품명·수량을 표시하는 DPS 현장 단말 화면',
            points: [
              '피킹 위치(슬롯)별 품명·수량 표시',
              '완료 처리 후 다음 피킹으로 진행',
              '관제 UI에서 오더·진행률 모니터링',
            ],
          },
          {
            code: 'RETURN',
            subtitle: '반품 처리',
            summary: '반품 상품의 이미지와 수량을 슬롯에 표시해 검수부터 재입고·재분류까지 한 번에 처리합니다.',
            uiAlt: '반품 검수 수량과 셀별 반품 상품을 관리하는 RETURN 관제 UI 화면',
            terminalAlt: '반품 상품 이미지와 완료 수량을 슬롯별로 표시하는 RETURN 현장 단말 화면',
            points: [
              '반품 상품 이미지·수량을 슬롯에 표시',
              '재입고·재분류 위치 지시',
              '관제 UI에서 반품 처리 이력 관리',
            ],
          },
        ],
        highlights: [
          { label: 'ACCURACY', value: '오피킹률 95%↓', note: 'LED·바코드 검수와 슬롯 안내로 오분류 차단' },
          { label: 'REAL-TIME', value: '위치·작업 상태 연동', note: 'RTLS·AMR 키오스크·관제 UI 실시간 동기화' },
          { label: 'APPLICATION', value: '물류·제조·유통 현장', note: '탐색·픽업·분류·반품까지 하나로 통합' },
        ],
        supply: {
          kicker: 'SUPPLY PATTERNS',
          title: '공간 인식 · 실행 · 분류 개별 또는 결합 공급',
          intro: 'Total Solution뿐 아니라 고객 요청과 현장 조건에 따라 필요한 솔루션만 단독 또는 결합해 공급합니다.',
          note: '공급 범위와 구성은 고객 요청과 현장 조건에 따라 협의합니다.',
          groups: [
            {
              kind: '개별 공급',
              items: [
                { pattern: '공간 인식 (RTLS)', scope: 'UWB 측위 · 자산 탐색 · Tag 현장 표시' },
                { pattern: '공간 실행 (ROBOT)', scope: 'AMR 운영 · Robot IMS 차량·미션 관제' },
                { pattern: '공간 분류 (DAS)', scope: 'DAS · DPS · RETURN 분배·피킹·반품 처리' },
              ],
            },
            {
              kind: '결합 공급',
              items: [
                { pattern: '공간 인식 + 실행', scope: '보정 좌표를 AMR 목적지·픽업에 연동' },
                { pattern: '공간 실행 + 분류', scope: 'AMR 픽업·운반에 AMR 키오스크·분배·피킹 연동' },
                { pattern: '공간 인식 + 분류', scope: '위치 탐색·Tag 표시와 분배·피킹 연계' },
              ],
            },
            {
              kind: 'Total Solution',
              items: [
                {
                  pattern: '공간 인식 + 공간 실행 + 공간 분류',
                  scope: '실시간으로 찾고 → 로봇으로 실행하고 → DAS·DPS·RETURN으로 분류까지 하나로 운영',
                  featured: true,
                },
              ],
            },
          ],
        },
      },
    },
    news: {
      kicker: 'NEWSROOM',
      title: '오아식스 소식',
      intro: '제품·기술·파트너십 관련 공지와 새 소식을 게시판에서 확인하세요.',
      write: '소식 등록',
      writeTitle: '새 소식 등록',
      writeIntro: '제목과 본문을 입력하면 소식 게시판에 바로 올라갑니다. 이미지, 유튜브·비메오 링크, 동영상 파일도 함께 첨부할 수 있습니다. 로컬에서 등록한 글과 파일은 배포 후 모든 방문자에게 보입니다.',
      loading: '소식을 불러오는 중입니다.',
      empty: '등록된 소식이 없습니다.',
      missing: '해당 소식을 찾을 수 없습니다.',
      back: '목록으로',
      remove: '삭제',
      confirmDelete: '이 소식을 삭제할까요?',
      required: '제목과 내용을 입력해 주세요.',
      forbidden: '권한이 없어 등록하거나 삭제할 수 없습니다.',
      loginTitle: '관리자 로그인',
      loginIntro: '소식을 등록하거나 삭제하려면 관리자 비밀번호가 필요합니다.',
      password: '비밀번호',
      loginSubmit: '로그인',
      loginError: '비밀번호가 올바르지 않습니다.',
      logout: '로그아웃',
      relatedKicker: 'RELATED',
      related: '관련 콘텐츠',
      columns: { no: '번호', category: '구분', title: '제목', date: '날짜' },
      categories: { notice: '공지', news: '소식', media: '미디어' },
      form: {
        category: '구분',
        date: '날짜',
        title: '제목',
        titleEn: 'Title (EN)',
        body: '내용',
        bodyEn: 'Body (EN)',
        submit: '등록',
        cancel: '취소',
        media: '이미지 · 영상',
        mediaHint: '이미지 URL, YouTube/Vimeo 링크, 또는 이미지·동영상 파일을 추가할 수 있습니다.',
        mediaUrl: '미디어 URL',
        mediaCaption: '캡션 (선택)',
        mediaAdd: 'URL 추가',
        mediaFile: '파일 첨부',
        mediaRemove: '제거',
        mediaInvalid: '지원하는 이미지·영상 주소가 아닙니다.',
        mediaError: '파일을 첨부하지 못했습니다. 이미지이거나 로컬 개발 서버에서 다시 시도해 주세요.',
      },
    },
    contact: {
      kicker: 'Partnership / PoC / SI',
      title: ['현장의 다음 장면을', '함께 만들어 보세요.'],
      copy: '스마트 물류·제조·유통 현장의 RTLS·AMR·DAS 현장 실증, WMS/MES/ERP 연동, 개별·결합 공급 및 공동 사업까지 논의할 수 있습니다.',
      visualAlt: '밝은 회의실에서 WMS·MES·위치 지도를 함께 보며 시스템 연동을 논의하는 장면',
      copyEmail: '이메일 주소 복사',
      copiedEmail: '복사됨: contact@oaxis.co.kr',
      topicLabel: '문의 유형 선택',
      topics: [
        { id: 'poc', label: '현장 PoC 문의', subject: '[OAXIS] 현장 PoC(RTLS·AMR·DAS) 문의' },
        { id: 'das', label: 'DAS·DPS·RETURN 도입', subject: '[OAXIS] DAS·DPS·RETURN 솔루션 도입 문의' },
        { id: 'si', label: 'WMS/MES 시스템 연동', subject: '[OAXIS] WMS/MES/ERP 시스템 연동 문의' },
        { id: 'partner', label: '파트너십·공동 사업', subject: '[OAXIS] 파트너십 및 공동 사업 문의' },
      ],
      related: [
        {
          title: '현장 PoC',
          imageAlt: '밝은 공장 통로에서 AGV와 위치 지도를 확인하는 현장 실증',
        },
        {
          title: '시스템 연동',
          imageAlt: '밝은 사무실에서 WMS·MES·위치 지도를 연동해 보는 화면',
        },
        {
          title: '공동 사업',
          imageAlt: '밝은 물류 현장에서 피킹 동선 지도를 함께 검토하는 장면',
        },
      ],
    },
    footer: {
      tagline: 'AI 공간 지능 · 공간 인식(RTLS) · 공간 실행(ROBOT) · 공간 분류(DAS)',
      copyright: '© OAXIS Co., Ltd. All rights reserved.',
      sortingLink: '공간 분류',
      ctaBand: {
        kicker: 'POC · DEPLOYMENT · PARTNERSHIP',
        title: '현장에 맞는 공간 인식 · 실행 · 분류 구성을 함께 논의해 보세요.',
        button: '파트너십 문의',
      },
    },
    lightbox: {
      zoomHint: '클릭하여 확대',
      close: '닫기',
    },
  },
  en: {
    meta: {
      title: 'OAXIS | AI Spatial Intelligence · Awareness · Execution · Sorting',
      description: 'A Total Solution for Spatial Awareness (RTLS), Spatial Execution (AMR), and AX-driven Spatial Sorting (DAS·DPS·RETURN) — OAXIS Co., Ltd.',
    },
    nav: {
      homeAria: 'OAXIS home',
      menuAria: 'Primary navigation',
      company: 'Company',
      products: 'Products',
      productsMenuAria: 'Product list',
      hardware: 'Hardware',
      software: 'Software',
      technology: 'Technology',
      solutions: 'Solutions',
      solutionsMenuAria: 'Solution list',
      solutionsNav: [
        { id: 'awareness', title: 'Spatial Awareness (RTLS)' },
        { id: 'robot', title: 'Spatial Execution (ROBOT)' },
        { id: 'das', title: 'Spatial Sorting (DAS)' },
        { id: 'industries', title: 'Industries' },
      ],
      news: 'News',
      contact: 'Partnership inquiry',
      language: 'Language',
    },
    home: {
      kicker: 'AI Spatial Intelligence · Awareness · Execution · Sorting',
      title: ['Read the space,', 'reshape operations.'],
      copy: 'A Total Solution for Spatial Awareness in real time, Spatial Execution with autonomous mobile robots, and AX-driven Spatial Sorting.',
      proofs: ['Spatial Awareness · RTLS', 'Spatial Execution · ROBOT', 'Spatial Sorting · DAS'],
      cta: 'Explore the platform',
      note: 'OAXIS / SPATIAL AWARENESS · EXECUTION · SORTING',
      visualAlt: 'A site where mint path lines make the space readable and the flow of people and assets visible',
      pillars: {
        kicker: 'TOTAL SOLUTION · 3 PILLARS',
        title: ['Perceive, execute,', 'and sort as one.'],
        intro:
          'Built on real-time Spatial Awareness (RTLS), OAXIS connects autonomous Spatial Execution (ROBOT) and AX-driven Spatial Sorting (DAS) into one unified platform.',
        more: 'Explore →',
        items: [
          {
            id: 'awareness',
            number: '01',
            badge: 'SPATIAL AWARENESS · RTLS',
            title: 'Spatial Awareness',
            description:
              'Fuses 10cm-level UWB identity with 60GHz untagged radar tracking to read people, assets, and inventory without blind spots.',
            metric: '10cm accuracy · 10,000+ tags',
            imageAlt: 'A site where identified objects and unidentified targets are tracked together in one space',
          },
          {
            id: 'robot',
            number: '02',
            badge: 'SPATIAL EXECUTION · ROBOT',
            title: 'Spatial Execution',
            description:
              'Sends corrected live coordinates as dynamic destinations so Spatial Cart and Robot IMS execute pickups and transfers autonomously.',
            metric: 'Dynamic destinations · AMR transfer',
            imageAlt: 'Fulfillment aisle showing UWB tracking on the AMR and UWB tags on moving and fixed assets',
          },
          {
            id: 'das',
            number: '03',
            badge: 'SPATIAL SORTING · DAS',
            title: 'Spatial Sorting',
            description:
              'Runs distribution (DAS), picking (DPS), and returns (RETURN) through one control UI and floor slot terminal stack.',
            metric: '95%+ fewer mis-picks · 3-mode sync',
            imageAlt: 'DAS Server control UI managing DAS, DPS, and RETURN operations on one platform',
          },
        ],
      },
    },
    company: {
      title: ['We connect every flow on site', 'into one language.'],
      intro: 'OAXIS is an AI spatial intelligence platform company uniting Spatial Awareness, Spatial Execution, and Spatial Sorting.',
      factoryAlt: 'OAXIS control room monitoring a live indoor location map overlooking the warehouse',
      values: [
        {
          number: '01 — PRECISION',
          title: 'cm-level ultra-precise tracking',
          description: 'AI deep-learning correction holds 10cm accuracy even in high-multipath, reflective environments.',
          imageAlt: 'Warehouse assets with tags and centimeter-level coordinate overlays',
        },
        {
          number: '02 — EFFICIENCY',
          title: 'One-stop hybrid infrastructure',
          description: 'A unified infrastructure cuts deployment and maintenance cost by 40%.',
          imageAlt: 'Hybrid infrastructure of ceiling anchors and integrated gateways',
        },
        {
          number: '03 — INTELLIGENCE',
          title: 'AI spatial intelligence',
          description: 'Real-time 3D computation and optimal routing maximize on-site efficiency.',
          imageAlt: 'Logistics robots following AI-optimized routes',
        },
      ],
      vision: {
        kicker: 'TRIPLE ANY VISION',
        title: ['Expanding spatial intelligence', 'with Triple Any autonomy.'],
        intro:
          'Triple Any encompasses Spatial Awareness, Spatial Execution, and Spatial Sorting. It interprets both space and task intent to move and work autonomously at fixed or arbitrary locations, and autonomously execute and sort right on time.',
        stageImageAlt: 'An autonomous mobile manipulator following a dynamic path toward a tagged cart in a smart factory',
        techLink: 'Explore VLN · VLA execution technology →',
        threeAny: [
          {
            number: '01',
            word: 'Anywhere',
            title: 'Fixed & arbitrary locations',
            description: 'Powered by Spatial Awareness, navigates autonomously to registered destinations or arbitrary on-site locations.',
          },
          {
            number: '02',
            word: 'Anything',
            title: 'Autonomous execution & sorting',
            description: 'Interprets task intent to autonomously perform collection, transfer, unloading, and on-site sorting.',
          },
          {
            number: '03',
            word: 'Anytime',
            title: 'Right-on-time autonomous flow',
            description: 'Verifies live status and safety to autonomously trigger execution and sorting whenever demand arises.',
          },
        ],
      },
    },
    products: {
      kicker: 'HARDWARE SPECS',
      title: 'Hardware specifications and key details',
      hardware: 'Hardware',
      software: {
        kicker: 'SOFTWARE',
        title: 'From location to mission and sorting',
        intro: 'The system stack links work orders, floor locations, and sorting, while Robot IMS and DAS software run vehicles, picking, distribution, and returns.',
        nav: [
          { id: 'software-system', title: 'System Architecture' },
          { id: 'software-robot', title: 'Spatial Execution (Robot IMS)' },
          { id: 'software-das', title: 'Spatial Sorting (DAS Software)' },
        ],
        system: {
          kicker: 'SYSTEM ARCHITECTURE',
          title: 'Spatial Awareness · Execution · Sorting Architecture',
          intro: 'REST API, MQTT, and SSE connect four layers. Work orders, missions, and sorting flow down. Location, status, and results flow up.',
          down: 'Orders · missions · sorting ↓',
          up: '↑ Location · status · results',
          foot: '',
          layers: [
            {
              number: '04',
              title: 'BUSINESS SYSTEMS',
              items: [
                { name: 'MES', note: 'Production orders · results' },
                { name: 'WMS', note: 'Inventory · location · outbound' },
                { name: 'POS · ORDER', note: 'Order · payment · pickup' },
                { name: 'OPERATOR', note: 'Operating policy · monitoring' },
              ],
            },
            {
              number: '03',
              title: 'APP & DATA',
              items: [
                { name: 'LOCKER FRONTEND', note: 'Pickup UX' },
                { name: 'DAS SERVER', note: 'DAS · DPS · RETURN control' },
                { name: 'CENTRAL SERVER', note: 'Business logic' },
                { name: 'BACKEND MANAGER', note: 'Admin console · API' },
                { name: 'MONGODB', note: 'Location logs · attributes' },
                { name: 'REDIS · ZK · ZMQ', note: 'State · events' },
              ],
            },
            {
              number: '02',
              title: 'RTLS & API',
              items: [
                { name: 'API LAYER', note: 'API Gateway · Flask API' },
                { name: 'MESSAGE & RTLS', note: 'RTLS Broker · Socket Daemon' },
                { name: 'DAS INTERFACE', note: 'Cell assort · LED · barcode sync' },
                { name: 'REALTIME STREAM', note: 'SSE · Bridge/Codec · Web Tracker' },
              ],
            },
            {
              number: '01',
              title: 'EDGE & FIELD',
              items: [
                { name: 'SPATIAL GATEWAY', note: 'Field signal collection' },
                { name: 'SPATIAL TAG', note: 'Location signal' },
                { name: 'SPATIAL ANCHOR', note: 'Location reference' },
                { name: 'SPATIAL CART (AMR)', note: 'Mission execution · AMR Kiosk' },
                { name: 'DAS · DASHBOARD · SIGNAGE', note: 'Slot · Barcode · LED · Contents' },
              ],
            },
          ],
        },
        robot: {
          kicker: 'SPATIAL EXECUTION · ROBOT SOFTWARE',
          title: 'Coordinates become robot missions.',
          intro:
            'Robot IMS runs vehicles, missions, and history on one screen. The AMR kiosk finishes pickup, add, and remove on the floor.',
          items: [
            {
              title: 'Robot IMS',
              description:
                'See facilities, routes, and AMR positions, and monitor fleet link, motion, and battery. Assign a target and destination, then keep progress, completion, and exceptions in the history. OAXIS owns monitoring. The Fleet Manager owns driving and safety control.',
              imageAlt: 'Robot IMS screen showing AMR positions and a transport order',
            },
            {
              title: 'AMR Kiosk',
              description:
                'Finish pickup, add, and remove in order on the robot screen. An LED marks the target cart, the quantity is confirmed, and the job is closed. Mis-picks on the floor drop by 95% or more.',
              imageAlt: 'AMR kiosk showing pickup, add, and remove steps with the travel route',
            },
          ],
        },
        das: {
          kicker: 'SPATIAL SORTING · DAS SOFTWARE',
          title: 'Run distribution, picking, and returns on one unified software platform.',
          intro:
            'Switch modes inside a single DAS Server control UI to manage DAS (distribution), DPS (picking), and RETURN operations while syncing floor slot terminals and AMR kiosks in real time.',
          items: [
            {
              title: 'DAS Server (Unified DAS · DPS · RETURN)',
              description:
                'Manage B2B store distribution (DAS), B2C batch picking (DPS), and return inspection/re-sorting (RETURN) through one control UI and floor terminal stack — cutting mis-picks by 95% or more with LED and barcode verification.',
              imageAlt: 'DAS Server control UI managing DAS, DPS, and RETURN operations on one platform',
            },
          ],
        },
      },
      items: [
        {
          id: 'anchor',
          mark: 'A',
          title: 'Spatial Anchor',
          imageAlt: 'Spatial Anchor gateway with dual antennas',
          specs: [
            { label: 'Wireless', value: 'UWB (IEEE 802.15.4z), 2.4GHz (IEEE 802.15.4), 60GHz FMCW RADAR' },
            { label: 'Range', value: '50m+ radius' },
            { label: 'Power', value: 'PoE / DC 12V' },
            { label: 'Mounting', value: 'Ceiling / Wall' },
          ],
        },
        {
          id: 'tag',
          mark: 'T',
          title: 'Spatial Tag',
          imageAlt: '4-color Spatial Tag e-paper showing product name, process, quantity, work order, and operator',
          specs: [
            { label: 'Accuracy', value: 'Within 10cm' },
            { label: 'Display', value: '4.2" 4-color e-paper (B/W/R/Y)' },
            { label: 'Battery', value: 'AI sleep mode, 3+ years' },
            { label: 'Features', value: 'USB I/F, multi-function button, multi-color LED' },
          ],
        },
        {
          id: 'dashboard',
          mark: 'D',
          title: 'Spatial Dashboard',
          imageAlt: 'Spatial Dashboard showing a 3D facility map',
          specs: [
            { label: 'Display', value: 'Wide Stripe LCD /w touch' },
            { label: 'Interface', value: 'Ethernet / Wi-Fi' },
            { label: 'Functions', value: '3D map, tag control' },
            { label: 'Mounting', value: 'Shelf / rack front install' },
          ],
        },
        {
          id: 'cart',
          mark: 'C',
          title: 'Spatial Cart',
          imageAlt: 'OAXIS Spatial Cart with the display post raised',
          note: 'Appearance may change depending on the site.',
          views: [
            { label: 'Standard', imageAlt: 'OAXIS Spatial Cart standard model without a display post' },
            { label: 'Display Post', imageAlt: 'OAXIS Spatial Cart extended with a display post' },
          ],
          specs: [
            { label: 'Form', value: 'Standard and Display Post' },
            { label: 'Size', value: '780 × 506 × 270mm / 840mm turning diameter' },
            { label: 'Payload', value: 'Up to 300kg, lift optional' },
            { label: 'Speed', value: 'Up to 1.5m/s, 1.2m/s loaded / arrival ±40mm·2°, end ±10mm·1°' },
            { label: 'Navigation', value: 'Laser SLAM, optional Visual SLAM / depth camera' },
            { label: 'Battery', value: 'LFP 24V 30Ah / 12h unloaded, 4.5h typical / 30→80% about 2h' },
            { label: 'Link', value: '4G · Wi-Fi · LoRa · Bluetooth' },
          ],
        },
      ],
    },
    technology: {
      title: ['From edge to cloud,', 'we design the operating architecture.'],
      intro: 'One platform that collects, interprets, and acts on field data immediately.',
      overview: [
        'A real-time location system (RTLS) is complete when tag, anchor, and radar hardware, software that computes and visualizes coordinates, and on-site infrastructure work as one system. OAXIS designs and integrates all three with in-house technology. Attach tags where identity is needed, track untagged targets with high-performance radar, and place Spatial Anchors at key points — then everything from signal transmit/receive to coordinate calculation and on-screen display is handled inside our own stack.',
        'The core is the Hybrid Spatial Engine, which combines Ultra-wideband (UWB) precision positioning with high-performance radar. UWB identifies tagged objects at centimeter-level coordinates, while radar tracks untagged targets in real time. With multi-anchor time synchronization and error correction, identified and unidentified objects stay in one stable indoor space.',
      ],
      pillars: ['Hardware', 'Software', 'Infrastructure'],
      architecture: [
        { title: 'EDGE SERVER', note: 'Cleanse · Compute', imageAlt: 'Edge server refining and computing field data' },
        { title: 'AI CORE', note: 'Correct · Hybrid detection', imageAlt: 'AI core correcting location and detecting identified and unidentified objects' },
        { title: 'MIDDLEWARE', note: 'WMS · MES · AMR · DAS Link', imageAlt: 'Middleware connecting WMS, MES, ERP, AMR, and DAS' },
        { title: 'ADAPTIVE CLOUD', note: '3D Spatial Compute', imageAlt: 'Adaptive cloud performing 3D spatial compute' },
      ],
      hybrid: {
        kicker: 'SPATIAL AWARENESS · HYBRID SPATIAL ENGINE',
        title: 'Unite identified, untagged, and DAS sorting flows in one space.',
        copy: 'Typical RTLS sees only tagged targets. The Hybrid Spatial Engine combines UWB identified positioning, 60GHz high-performance radar tracking, and unified DAS·DPS·RETURN sorting in one spatial model — aligning RTLS, ROBOT, and DAS into end-to-end operational synergy.',
        imageAlt: 'A site where identified objects and unidentified targets are tracked together in one space',
        points: [
          {
            title: 'UWB identified positioning',
            description:
              'People, assets, and inventory with Spatial Tags are read with an ID and located in real time at centimeter level via TDoA. Use this when work orders, history, permissions, or asset control need a who and a what.',
            example: 'Example: picking operators and cell stock, manufacturing WIP and process carts, and high-value retail goods or hospital devices appear with a name and coordinates.',
          },
          {
            title: 'High-performance radar tracking',
            description:
              'People, equipment, and movers without tags are detected and tracked by 60GHz FMCW radar. It reads position and motion without asking for identity, so targets you cannot or need not tag are not missed.',
            example: 'Example: warehouse visitors, people crossing a production line, store shoppers, and hospital companions are followed as live untagged tracks.',
          },
          {
            title: 'Unified DAS · DPS · RETURN sorting',
            description:
              'Manages distribution (DAS), picking (DPS), and return processing (RETURN) in one control UI and terminal stack. Combines heterogeneous RTLS and AMR robotics technologies to maximize search-to-sort synergy.',
            example: 'Example: items located by UWB and delivered by AMRs are immediately sorted, picked, or returned on one DAS platform.',
          },
        ],
        merits: [
          {
            title: 'Visibility without blind spots',
            description: 'Radar reads untagged targets so identified and unidentified flows share one map, closing gaps that tag-only RTLS leaves open across site types.',
            example: 'Example: an untagged person in a picking aisle, process corridor, store aisle, or ward hallway is shown as a congestion or collision zone.',
          },
          {
            title: 'Heterogeneous tech synergy (RTLS · ROBOT · DAS)',
            description: 'Fuses UWB coordinates, radar tracks, AMR missions, and DAS sorting results in a single operations view so distinct technologies cut waiting, bottlenecks, and mis-sorts together.',
            example: 'Example: real-time location (RTLS) → autonomous pickup & transport (ROBOT) → LED/barcode sorting (DAS) run seamlessly.',
          },
          {
            title: 'One-platform DAS · DPS · RETURN management',
            description: 'Run distribution, picking, and returns on one server and terminal architecture instead of separate point systems — simply switch operating modes per shift.',
            example: 'Example: run DAS for morning B2B outbound, DPS for afternoon B2C batch picking, and RETURN for inspection and restocking.',
          },
        ],
        cases: [
          {
            title: 'Smart logistics & fulfillment',
            description: 'Identify cell stock and operators with UWB, track untagged paths with radar, and link AMR transport with DAS·DPS sorting and picking to cut bottlenecks and mis-picks.',
          },
          {
            title: 'Smart manufacturing & process control',
            description: 'Follow WIP, carts, and operators with tags, read line traffic with radar to prevent AGV/AMR crossings, and connect material supply with process distribution.',
          },
          {
            title: 'Smart retail & healthcare',
            description: 'Run store inventory sorting, RETURN processing, staff/medical-device identification, and untagged visitor flow tracking on one spatial platform.',
          },
        ],
      },
      vlnVla: {
        kicker: 'SPATIAL EXECUTION · VLN · VLA',
        title: 'Turn natural-language commands into autonomous navigation and floor actions.',
        copy: 'Generative AI-powered VLN resolves natural-language destinations while VLA produces context-aware manipulation, unloading, and alert sequences. High-level understanding and planning run on the server, while latency-sensitive perception and safety control run on the robot edge.',
        visuals: [
          {
            label: 'VLN · VLA 3D Semantic Navigation & Action',
            imageAlt: 'An OAXIS Spatial Cart mobile manipulator in a bright smart warehouse following a mint navigation path around a pallet obstacle and picking a highlighted parts bin',
          },
          {
            label: 'Natural-Language AI Command → Auto Mission',
            imageAlt: 'OAXIS AI voice instruction UI turning a natural-language request into an automated AMR transport plan',
          },
        ],
        items: [
          {
            badge: 'VLN',
            subtitle: 'Vision → Language → Navigation',
            description: 'Turns natural-language commands into 3D target coordinates.',
          },
          {
            badge: 'VLA',
            subtitle: 'Vision → Language → Action',
            description: 'Translates scene context into motion, unloading, and alert actions.',
          },
          {
            badge: 'SERVER · EDGE',
            subtitle: 'Server planning / Edge control',
            description: 'Server handles AI planning; robot edge runs real-time control and safety.',
          },
        ],
      },
      das: {
        kicker: 'SPATIAL SORTING · DAS ENGINE',
        title: 'Connect positioning and robotics straight to floor sorting and verification.',
        copy: 'Once real-time positioning and robot transfer reach the floor, distribution, picking, and returns follow. OAXIS’s DAS execution engine syncs with WMS, MES, and the AMR kiosk via REST API, MQTT, and SSE to handle slot terminal display, LED and barcode verification, and exception blocking in one stack.',
        uiAlt: 'DAS Server control UI directing distribution, picking, and return jobs in real time',
        terminalAlt: 'DAS floor terminal displaying per-slot distribution quantities and completion colors',
        points: [
          {
            title: 'Single-screen guidance · live sync',
            description:
              'Displays origin, destination, step progress, item, and quantity on the control UI and floor slot terminals at the same time. Syncs live with RTLS coordinates and AMR mission status so every order and result is recorded.',
            example: 'Example: B2B store distribution quantities and completion rates stay synced across the control UI, slot terminals, and AMR kiosk.',
          },
          {
            title: 'Dual LED · barcode verification',
            description:
              'Verifies target items and quantities through slot color/LED guidance and barcode scans. Operators spot the exact target cell immediately, cutting mis-picks by 95% or more.',
            example: 'Example: scanning a barcode lights up the matching destination slot and switches its color once quantity is confirmed.',
          },
          {
            title: 'Instant exception control · 3-mode engine',
            description:
              'Manual input, issue reporting, and departure locks before confirmation stop errors on the floor. One engine switches seamlessly across DAS (distribution), DPS (picking), and RETURN modes.',
            example: 'Example: run DAS for B2B outbound, DPS for B2C batch picking, and RETURN for inspection and re-sorting on the same terminals.',
          },
        ],
        synergies: [
          {
            title: 'Unified DAS · DPS · RETURN management',
            description: 'Operate distribution, picking, and returns through one control UI and floor terminal system instead of separate silos.',
          },
          {
            title: 'RTLS × DAS synergy',
            description: 'Links real-time UWB asset lookup and Tag LED guidance with DAS slot distribution and picking to cut search time.',
          },
          {
            title: 'ROBOT (AMR) × DAS synergy',
            description: 'Connects AMR autonomous pickup and transport with AMR kiosks and DAS terminals for a seamless search-to-sort automation flow.',
          },
        ],
      },
      diff: {
        kicker: 'Differentiation',
        title: 'Differentiation',
        intro: 'Three advantages of OAXIS versus beacon/RFID and tag-only UWB RTLS. Identity comes from UWB, untagged tracking from high-performance radar, and floor execution from AMR and DAS.',
        items: [
          {
            title: 'Precision · NLOS handling',
            description:
              'Beacon/RFID stays at zone-level recognition, and generic UWB error grows in metal-heavy NLOS sites. OAXIS adds AI deep-learning signal correction to hold 10cm-level precision in harsh field conditions.',
            imageAlt: 'Warehouse aisle with a 10cm-level location pin',
          },
          {
            title: 'One-stop integrated supply',
            description:
              'Mixing positioning hardware, robot control, and sorting software from different vendors creates integration cost and accountability gaps. We supply anchors, tags, displays, DAS terminals, and the AI platform as one architecture.',
            imageAlt: 'Anchors, tags, and displays connected into one platform',
          },
          {
            title: 'On-site display · execution link',
            description:
              'Most RTLS only show location on a monitoring screen. Spatial Tags, Spatial Dashboards, and DAS terminals display work orders, sorting counts, and LED cues directly on the floor.',
            imageAlt: 'A site where shelf e-paper tags and a Spatial Dashboard confirm work instructions',
          },
        ],
      },
    },
    solutions: {
      title: ['Applied to every site', 'that needs data.'],
      intro: 'Precise location data finds bottlenecks and recommends a better next action.',
      items: [
        {
          number: '01',
          title: 'Smart logistics & fulfillment',
          description: 'High-density cell tracking, picking-path optimization, and DAS·DPS sorting',
          imageAlt: 'Smart logistics site with picking paths in a high-density cell warehouse',
        },
        {
          number: '02',
          title: 'Smart manufacturing & process control',
          description: 'WIP tracking and AGV/AMR integration to prevent bottlenecks',
          imageAlt: 'Smart manufacturing process with AGVs moving work-in-progress',
        },
        {
          number: '03',
          title: 'Smart retail & healthcare',
          description: 'Live customer flow, medical-device tracking, and store/RETURN sorting',
          imageAlt: 'Retail customer flow and hospital medical-device tracking together',
        },
      ],
      stat: 'Simultaneous tag monitoring and real-time updates for faster decisions.',
      statAlt: 'Live control screen tracking thousands of tags at once',
      awareness: {
        kicker: 'SPATIAL AWARENESS · RTLS',
        title: ['Read identified and untagged flows', 'in one space.'],
        intro:
          'Our Hybrid Spatial Engine combines UWB precision positioning with 60GHz radar to track moving assets, fixed inventory, and untagged paths in real time — displaying instructions directly on Spatial Tags and Dashboards.',
        imageAlt: 'A site where identified objects and unidentified targets are tracked together in one space',
        hardwareLink: 'View Spatial Anchor · Tag · Dashboard hardware specs →',
        metrics: [
          { label: 'UWB IDENTITY', value: '10cm-level accuracy', note: 'AI NLOS correction holds precision in reflective metal sites' },
          { label: '60GHz RADAR', value: 'Untagged live tracking', note: 'Eliminates blind spots for visitors, pedestrians, and pallets' },
          { label: 'LIVE FUSION', value: '10,000+ live tags', note: 'Feeds real-time coordinates directly into robots and sorting' },
        ],
      },
      robot: {
        kicker: 'SPATIAL EXECUTION · ROBOT',
        jump: 'See Spatial Execution',
        title: ['Find, move, and confirm', 'in one flow.'],
        intro:
          'Spatial Awareness (RTLS) locates the target, and Spatial Execution (ROBOT) moves, picks, and carries it. The asset’s current location — not a fixed coordinate — becomes the AMR destination and work order.',
        imageAlt: 'Fulfillment aisle showing UWB tracking on the AMR and UWB tags on moving and fixed assets',
        loop: [
          { number: '01', title: 'Work request', note: 'WMS or MES names the job and the target' },
          { number: '02', title: 'Live location', note: 'Tags and anchors collect the asset coordinate and status' },
          { number: '03', title: 'Dynamic mission', note: 'AI Core sets the destination from the current coordinate' },
          { number: '04', title: 'Search and carry', note: 'The AMR confirms the target, then picks up and transfers it' },
          { number: '05', title: 'Sorting & sync', note: 'Assorting, picking, and return results sync back to monitoring' },
        ],
        items: [
          {
            title: 'Spatial Cart',
            description:
              'UWB tracks the AMR and moving or fixed assets to find the pickup target. Laser SLAM handles driving, and the Spatial Tag screen and LED let the operator and the robot confirm the same item.',
            imageAlt: 'An OAXIS AMR reading obstacles and its path while driving a warehouse aisle',
            points: [
              '780 × 506 × 270mm · 840mm turning diameter',
              'Up to 300kg · optional lift',
              'Driving up to 1.5m/s · Laser SLAM',
              'Standard and Display Post models',
            ],
          },
          {
            title: 'Robot IMS',
            description:
              'See facilities, routes, and AMR positions on one screen, and run fleet status, battery, mission assignment, and execution history together.',
            imageAlt: 'Robot IMS screen showing AMR positions and a transport order',
            points: ['Space and vehicle monitoring', 'Fleet link, motion, and battery', 'Target and destination assignment', 'Progress, completion, and exceptions'],
          },
          {
            title: 'AMR Kiosk',
            description:
              'Finish pickup, add, and remove on the robot screen. An LED marks the target cart so the floor can confirm the pick immediately.',
            imageAlt: 'AMR kiosk showing pickup, add, and remove steps with the travel route',
            points: ['One-stop picking and distribution', 'LED marks the target cart', 'Confirm quantity, then complete add or remove', 'Mis-picks reduced by 95% or more'],
          },
        ],
      },
      das: {
        kicker: 'SPATIAL SORTING · DAS',
        jump: 'See Spatial Sorting',
        title: ['Distribution, picking, and returns', 'in one screen and terminal.'],
        intro:
          'Handle distribution (DAS), picking (DPS), and returns (RETURN) through a control UI and floor terminals linked with the AMR kiosk — connecting location search, robot pickup, and on-site sorting in one flow.',
        uiLabel: 'Control UI',
        terminalLabel: 'Floor Terminal',
        items: [
          {
            code: 'DAS',
            subtitle: 'Distribution Assist',
            summary: 'Displays outbound quantities per destination slot with color cues for fast, accurate B2B store distribution.',
            uiAlt: 'DAS control UI managing B2B store outbound orders and cell distribution status',
            terminalAlt: 'DAS floor terminal displaying per-slot distribution quantities and color status',
            points: [
              'Displays distribution quantity per destination slot',
              'Distinguishes active and completed slots by color',
              'Directs and tracks distribution jobs from the control UI',
            ],
          },
          {
            code: 'DPS',
            subtitle: 'Digital Picking',
            summary: 'Shows item names and quantities by picking slot for B2C batch orders, advancing automatically upon completion.',
            uiAlt: 'DPS control UI managing B2C outbound picking batches and progress rates',
            terminalAlt: 'DPS floor terminal displaying item images, names, and quantities by picking slot',
            points: [
              'Displays item name and quantity per picking slot',
              'Advances to the next pick immediately after confirmation',
              'Monitors orders and completion rates in the control UI',
            ],
          },
          {
            code: 'RETURN',
            subtitle: 'Return Processing',
            summary: 'Displays returned item images and quantities on each slot to guide inspection, restocking, and re-sorting.',
            uiAlt: 'RETURN control UI managing return inspection counts and per-cell returned items',
            terminalAlt: 'RETURN floor terminal displaying returned item images and completed counts per slot',
            points: [
              'Displays returned item image and quantity on each slot',
              'Guides restocking and re-sorting locations on the floor',
              'Tracks full return processing history in the control UI',
            ],
          },
        ],
        highlights: [
          { label: 'ACCURACY', value: '95%+ fewer mis-picks', note: 'LED and barcode verification blocks sorting errors' },
          { label: 'REAL-TIME', value: 'Location & job sync', note: 'Live sync across RTLS, AMR kiosk, and control UI' },
          { label: 'APPLICATION', value: 'Logistics · Mfg · Retail', note: 'Unified search, pickup, sorting, and return flow' },
        ],
        supply: {
          kicker: 'SUPPLY PATTERNS',
          title: 'Spatial Awareness · Execution · Sorting — standalone or combined',
          intro: 'Adopt the full Total Solution or deploy only the modules your site needs — standalone or in combination.',
          note: 'Supply scope and configuration are tailored to site requirements.',
          groups: [
            {
              kind: 'Standalone',
              items: [
                { pattern: 'Spatial Awareness (RTLS)', scope: 'UWB positioning · asset search · Tag floor display' },
                { pattern: 'Spatial Execution (ROBOT)', scope: 'AMR operations · Robot IMS fleet & mission control' },
                { pattern: 'Spatial Sorting (DAS)', scope: 'DAS · DPS · RETURN distribution, picking, and returns' },
              ],
            },
            {
              kind: 'Combined',
              items: [
                { pattern: 'Awareness + Execution', scope: 'Feeds corrected coordinates into AMR destinations and pickups' },
                { pattern: 'Execution + Sorting', scope: 'Links AMR pickup and transport with AMR kiosks and sorting/picking' },
                { pattern: 'Awareness + Sorting', scope: 'Connects location search and Tag display with sorting/picking' },
              ],
            },
            {
              kind: 'Total Solution',
              items: [
                {
                  pattern: 'Spatial Awareness + Execution + Sorting',
                  scope: 'Perceive in real time → execute with robots → sort with DAS·DPS·RETURN on one platform',
                  featured: true,
                },
              ],
            },
          ],
        },
      },
    },
    news: {
      kicker: 'NEWSROOM',
      title: 'OAXIS news',
      intro: 'Check notices and news on products, technology, and partnerships on the board.',
      write: 'Post news',
      writeTitle: 'Post a news item',
      writeIntro: 'Title and body appear on the news board immediately. You can also attach images, YouTube/Vimeo links, and video files. Posts and files saved in local development are shown to every visitor after publish.',
      loading: 'Loading news…',
      empty: 'No posts yet.',
      missing: 'This post could not be found.',
      back: 'Back to list',
      remove: 'Delete',
      confirmDelete: 'Delete this post?',
      required: 'Please enter a title and body.',
      forbidden: 'You do not have permission to post or delete news.',
      loginTitle: 'Admin sign-in',
      loginIntro: 'An admin password is required to post or delete news.',
      password: 'Password',
      loginSubmit: 'Sign in',
      loginError: 'The password is incorrect.',
      logout: 'Sign out',
      relatedKicker: 'RELATED',
      related: 'Related content',
      columns: { no: 'No.', category: 'Type', title: 'Title', date: 'Date' },
      categories: { notice: 'Notice', news: 'News', media: 'Media' },
      form: {
        category: 'Type',
        date: 'Date',
        title: 'Title (KO)',
        titleEn: 'Title (EN)',
        body: 'Body (KO)',
        bodyEn: 'Body (EN)',
        submit: 'Publish',
        cancel: 'Cancel',
        media: 'Images · video',
        mediaHint: 'Add an image URL, a YouTube/Vimeo link, or an image/video file.',
        mediaUrl: 'Media URL',
        mediaCaption: 'Caption (optional)',
        mediaAdd: 'Add URL',
        mediaFile: 'Attach file',
        mediaRemove: 'Remove',
        mediaInvalid: 'That is not a supported image or video address.',
        mediaError: 'The file could not be attached. Use an image, or try again on the local dev server.',
      },
    },
    contact: {
      kicker: 'Partnership / PoC / SI',
      title: ['Let’s build the next scene', 'on site together.'],
      copy: 'We can discuss RTLS, AMR, and DAS field PoCs for logistics, manufacturing, and retail, WMS/MES/ERP integration, and standalone or combined deployments.',
      visualAlt: 'A bright meeting room where teams review WMS, MES, and a live location map',
      copyEmail: 'Copy email address',
      copiedEmail: 'Copied: contact@oaxis.co.kr',
      topicLabel: 'Select inquiry topic',
      topics: [
        { id: 'poc', label: 'Field PoC', subject: '[OAXIS] Field PoC Inquiry (RTLS · AMR · DAS)' },
        { id: 'das', label: 'DAS · DPS · RETURN', subject: '[OAXIS] DAS · DPS · RETURN Solution Inquiry' },
        { id: 'si', label: 'WMS/MES Integration', subject: '[OAXIS] WMS/MES/ERP System Integration Inquiry' },
        { id: 'partner', label: 'Partnership', subject: '[OAXIS] Partnership & Joint Business Inquiry' },
      ],
      related: [
        {
          title: 'Field PoC',
          imageAlt: 'Bright factory aisle with AGVs and a live location map during a field PoC',
        },
        {
          title: 'System integration',
          imageAlt: 'Bright office reviewing connected WMS, MES, and location-map screens',
        },
        {
          title: 'Joint business',
          imageAlt: 'Sunlit warehouse meeting reviewing a picking-path map together',
        },
      ],
    },
    footer: {
      tagline: 'AI SPATIAL INTELLIGENCE · AWARENESS · EXECUTION · SORTING',
      copyright: '© OAXIS Co., Ltd. All rights reserved.',
      sortingLink: 'Sorting',
      ctaBand: {
        kicker: 'POC · DEPLOYMENT · PARTNERSHIP',
        title: 'Discuss the right Spatial Awareness, Execution, and Sorting setup for your site.',
        button: 'Partnership inquiry',
      },
    },
    lightbox: {
      zoomHint: 'Click to enlarge',
      close: 'Close',
    },
  },
}
