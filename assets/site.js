/* KaninDex 사이트 설정 (Liquid Glass kit). kit.js보다 먼저 불러옴.
   언어: 현재 사이트(privacy/support)가 가진 영어·한국어·독일어. */
window.SITE = {
  id: 'kanindex',
  name: 'KaninDex',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어'], ['de', 'Deutsch']],
  logo: { light: 'assets/img/icon.webp' },
  nav: [
    {
      k: 'support',
      href: 'support.html',
      label: { en: 'Support', ko: '지원', de: 'Support' }
    },
    {
      k: 'privacy',
      href: 'privacy.html',
      label: { en: 'Privacy', ko: '개인정보', de: 'Datenschutz' }
    }
  ],
  cta: {
    href: 'https://apps.apple.com/us/app/kanindex/id6765845295',
    label: { en: 'App Store', ko: 'App Store', de: 'App Store' }
  },
  titles: {
    home: { en: 'KaninDex', ko: 'KaninDex', de: 'KaninDex' },
    support: { en: 'KaninDex — Support', ko: 'KaninDex — 지원', de: 'KaninDex — Support' },
    privacy: { en: 'KaninDex — Privacy Policy', ko: 'KaninDex — 개인정보 처리방침', de: 'KaninDex — Datenschutzerklärung' }
  },
  descriptions: {
    home: {
      en: 'Understand AI-generated code by analyzing its structure, relationships, execution flow, and risks.',
      ko: 'AI가 만든 코드의 구조, 관계, 실행 흐름과 위험 지점을 이해하기 쉽게 분석합니다.',
      de: 'Macht KI-generierten Code verständlich, indem Struktur, Beziehungen, Ausführungsablauf und Risiken analysiert werden.'
    },
    support: {
      en: 'If you run into a problem with KaninDex or have a question, email us.',
      ko: 'KaninDex 사용 중 문제가 생겼거나 궁금한 점이 있다면 이메일로 연락해 주세요.',
      de: 'Wenn bei der Nutzung von KaninDex ein Problem auftritt oder Sie eine Frage haben, schreiben Sie uns eine E-Mail.'
    },
    privacy: {
      en: 'How KaninDex handles local project indexing, remote LLM provider usage, stored settings, support inquiries, and your choices.',
      ko: 'KaninDex가 로컬 프로젝트 인덱싱, 원격 LLM 제공자 사용, 저장된 설정, 지원 문의를 어떻게 처리하고 어떤 선택권을 드리는지 안내합니다.',
      de: 'Wie KaninDex mit lokaler Projektindizierung, Remote-LLM-Anbietern, gespeicherten Einstellungen und Supportanfragen umgeht und welche Wahl Sie haben.'
    }
  },
  foot: {
    links: [
      {
        href: 'index.html',
        label: { en: 'Home', ko: '홈', de: 'Startseite' }
      },
      {
        href: 'support.html',
        label: { en: 'Support', ko: '지원', de: 'Support' }
      },
      {
        href: 'privacy.html',
        label: { en: 'Privacy Policy', ko: '개인정보 처리방침', de: 'Datenschutzerklärung' }
      },
      {
        href: 'mailto:shteosis@gmail.com',
        label: { en: 'Contact', ko: '문의', de: 'Kontakt' }
      }
    ],
    notes: [
      {
        en: 'Apple, the Apple logo, Mac, macOS and App Store are trademarks of Apple Inc.',
        ko: 'Apple, Apple 로고, Mac, macOS, App Store는 Apple Inc.의 상표입니다.',
        de: 'Apple, das Apple-Logo, Mac, macOS und App Store sind Marken der Apple Inc.'
      }
    ],
    copy: '© 2026 Facta-Leopard'
  }
};
