export interface ScheduleEvent {
  time: string;
  title: string;
  description?: string;
  speakers?: string[];
  location?: string;
  topic?: string;
}

export interface ScheduleTrack {
  title: string;
  events: ScheduleEvent[];
}

export interface ScheduleDay {
  id: string;
  date: string;
  dayOfWeek: string;
  tracks: ScheduleTrack[];
}

export const scheduleData: ScheduleDay[] = [
  {
    id: '2025-12-01',
    date: 'Dec 01',
    dayOfWeek: 'Mon',
    tracks: [
      {
        title: 'Energy & Infrastructure',
        events: [
          { time: '08:00-11:30', title: 'Sinar Mas Land BSD Visit', description: 'Explore one of Indonesia\'s largest and most successful city developments.', location: 'BSD City' },
          { time: '12:00-13:00', title: 'Lunch' },
          { time: '14:00-15:30', title: 'Indonesia Huayou Cobalt', description: 'Visit a key player in the battery materials supply chain for new energy vehicles.', location: 'Pomalaa Industrial Park (IPIP)' },
          { time: '16:30-18:30', title: 'Indonesia Nanshan Aluminum', description: 'Tour a major alumina production base in Southeast Asia.', location: 'Galang Batang' },
        ],
      },
      {
        title: 'Technology & AI',
        events: [
          { time: '08:00-11:30', title: 'Sinar Mas Land BSD Visit', location: 'BSD City' },
          { time: '12:00-13:00', title: 'Lunch' },
          { time: '14:30-17:00', title: 'XL SMART', description: 'Engage with one of Indonesia\'s leading telecom operators and digital service providers.', location: 'XL Axiata Tower' },
          { time: '17:00-18:30', title: 'ASIX (Sinar Mas Group AI)', description: 'Discover the AI joint venture between Sinar Mas and China Mobile.' },
        ],
      },
      {
        title: 'Manufacturing',
        events: [
          { time: '08:00-11:00', title: 'Karawang Industrial Park', description: 'Visit a benchmark industrial park in Southeast Asia, home to major international companies.', location: 'Karawang' },
          { time: '11:10-12:00', title: 'CATL Factory Visit', location: 'Karawang Industrial Park' },
          { time: '12:30-13:30', title: 'Lunch' },
          { time: '14:00-15:30', title: 'Baosteel Indonesia', description: 'Learn about modern steel production and technology transfer.', location: 'Cikarang' },
        ],
      },
    ],
  },
  {
    id: '2025-12-02',
    date: 'Dec 02',
    dayOfWeek: 'Tue',
    tracks: [
       {
        title: 'Retail & Consumption',
        events: [
            { time: '08:30-09:30', title: 'Wanxinda Industrial Zone Visit', location: 'Wanxinda Industrial Zone' },
            { time: '09:30-13:00', title: 'MAP Headquarters & Retail Visit', description: 'Explore Southeast Asia\'s leading lifestyle retail giant, representing over 150 international brands.', location: 'Sahid Sudirman Center' },
            { time: '14:30-16:00', title: 'Aice Ice Cream Factory Visit', description: 'Visit Indonesia\'s #1 ice cream brand.', location: 'Aice Factory' },
            { time: '16:30-18:30', title: 'WOOK E-commerce Headquarters', description: 'A model for Chinese cross-border B2B e-commerce.', location: 'WOOK Headquarters' },
        ]
       },
       {
        title: 'Networking',
        events: [
            { time: '19:00-20:30', title: 'Industry Exchange Dinner' }
        ]
       }
    ]
  },
  {
    id: '2025-12-03',
    date: 'Dec 03',
    dayOfWeek: 'Wed',
    tracks: [
        {
        title: 'Finance & Social Impact',
        events: [
          { time: '09:00-12:00', title: 'Indonesia Capital Market Deep Dive', description: 'Visit the Indonesia Stock Exchange (IDX), the largest capital market in ASEAN.', location: 'Indonesia Stock Exchange' },
          { time: '12:00-13:30', title: 'Travel & Lunch' },
          { time: '13:30-19:05', title: 'Tzu Chi Foundation Visit', description: 'Experience one of Indonesia\'s most influential charitable organizations, with facility tours and roundtable discussions.', location: 'Tzu Chi Center' },
          { time: '16:10-16:20', title: 'Opening Remarks', speakers: ['Mr. Stephen Huang'] },
          { time: '16:40-17:30', title: 'Roundtable Sharing Session', speakers: ['Liu Sumei', 'Huang Sixian', 'Guo Zaiyuan', 'Franky O. Widjaja', 'Shi Chuan (Host)'] },
          { time: '17:30-17:40', title: 'Aice Sharing Session', speakers: ['Wang Jiacheng'] },
          { time: '19:05-20:30', title: 'Tzu Chi Vegetarian Dinner', location: 'Tzu Chi Center' },
        ]
      }
    ]
  },
  {
    id: '2025-12-04',
    date: 'Dec 04',
    dayOfWeek: 'Thu',
    tracks: [
       {
        title: 'Opening Ceremony & Policy',
        events: [
          { time: '08:40-09:05', title: 'Arrival & Opening', location: '2F Grand Ballroom' },
          { time: '09:05-09:30', title: 'Welcome Remarks', speakers: ['Liu Donghua', 'Franky O. Widjaja'], location: '2F Grand Ballroom' },
          { time: '09:30-10:00', title: 'Indonesian Investment Policy Sharing', description: 'Keynote on investment policy opportunities in Indonesia.', speakers: ['Airlangga Hartarto'], location: '2F Grand Ballroom' },
          { time: '10:00-10:40', title: 'Indonesian Roundtable: "Building Indonesia Industry 4.0"', speakers: ['Airlangga Hartarto', 'Rosan Perkasa Roeslani'], location: '2F Grand Ballroom' },
          { time: '10:40-11:10', title: 'Theme Sharing: AI Technology and Practice in China', description: 'Unlock Productivity, Unleash Imagination', speakers: ['Liu Qingfeng'], location: '2F Grand Ballroom' },
          { time: '11:10-11:50', title: 'Chinese Roundtable: "China-Indonesia Industrial Alignment"', speakers: ['Jiang Xipei', 'Yu Dexiang', 'Lin Meijin', 'Shi Chuan (Host)'], location: '2F Grand Ballroom' },
          { time: '11:50-12:10', title: 'China\'s Globalization Trends', speakers: ['Zhou Qiren'], location: '2F Grand Ballroom' },
          { time: '12:20-12:30', title: 'Signing Ceremony', location: '2F Grand Ballroom' },
        ]
       },
       {
        title: 'Industry Matchmaking',
        events: [
          { time: '12:30-14:00', title: 'Buffet Lunch / VIP Luncheon', location: '3F Grand Café' },
          { time: '14:00-18:00', title: 'Session: New Infrastructure, New Indonesia', description: 'Focus on urban renewal, industrial property, and modern logistics.', location: '5F Meeting Room III & IV', topic: 'New Infrastructure', speakers: ['Wang Chao', 'Liu Yong', 'Zhang Guoqing', 'He Yanxiu'] },
          { time: '14:00-18:00', title: 'Session: New Energy, New Manufacturing', description: 'From resource endowment to industrial upgrading in the energy and manufacturing sectors.', location: '5F Meeting Room I & II', topic: 'New Energy & Manufacturing', speakers: ['Hu Fang', 'Lionel A.', 'Chen Riling', 'Ye Hong'] },
          { time: '14:00-18:00', title: 'Session: New Retail, New Lifestyles', description: 'Decoding the needs of Indonesia\'s 280 million consumers.', location: '2F Bromo Room', topic: 'New Retail' },
        ]
       },
       {
        title: 'Networking',
        events: [
          { time: '18:00-21:00', title: 'Sinar Mas - Z.H.ISLAND Gala Dinner', description: 'Welcome dinner with remarks, award ceremony, and networking.', location: '2F Grand Ballroom' },
        ]
       }
    ]
  },
    {
    id: '2025-12-05',
    date: 'Dec 05',
    dayOfWeek: 'Fri',
    tracks: [
        {
        title: 'Industry Forums & Departure',
        events: [
          { time: '09:00-12:00', title: 'Forum IV: New Opportunities in Healthcare', description: 'From medical services to biotech, exploring Indonesia\'s healthcare industry.', location: '2F Grand Ballroom A', topic: 'Healthcare' },
          { time: '09:00-12:00', title: 'Forum V: AI as the "Core" Growth Engine', description: 'Powering Indonesia\'s digital economy for the next decade.', location: '2F Grand Ballroom B+C', topic: 'AI & Digital Economy' },
          { time: '12:00-14:00', title: 'Buffet Lunch', location: '3F Grand Café' },
          { time: '14:00-20:00', title: 'Free Networking / Airport Transfer' },
        ]
      }
    ]
  }
];


export interface Participant {
  name: string;
  type: 'Organizer' | 'Partner' | 'Company';
  description: string;
  collaboration?: string;
}

export const participantsData: Participant[] = [
  { name: 'Z.H.ISLAND', type: 'Organizer', description: 'A trusted network and platform for business matching, founded in 2011. It is an innovative digital platform exclusively designed for enterprise owners and startup founders.' },
  { name: 'sinarmas', type: 'Organizer', description: 'One of the largest conglomerates in Indonesia. It was formed in 1938. The business has 7 pillars: Pulp & Paper, Agri-business and Food, Financial Services, Developer and Real Estate, Communications and Technology, Energy and Infrastructure, and Healthcare.' },
  { name: 'iFlytek', type: 'Partner', description: 'A world leading artificial intelligence company, dedicated to the research of intelligent speech and language technologies.' },
  { name: 'ZTE', type: 'Partner', description: 'A global leader in telecommunications and information technology.' },
  { name: 'Lark', type: 'Partner', description: 'A next-generation collaboration suite that integrates messenger, video conferencing, calendar, and docs.' },
  { name: 'Aice', type: 'Partner', description: 'The most popular ice cream brand in Indonesia, committed to providing quality, enjoyment, and innovative ice cream products.' },
  { name: 'PT Transmedic Indonesia', type: 'Company', description: 'A key player in Southeast Asia\'s med-tech distribution industry, specializing in advanced medical devices across orthopaedics, cardiology, oncology, and more.', collaboration: 'Seeking partnerships to introduce robotic/navigation tech, exclusive distribution for ASEAN entry, and joint development of clinical centers of excellence.' },
  { name: 'PT First Medical Indonesia', type: 'Company', description: 'Authorized national distributor of Mindray and Seca, supplying over 350 hospitals and 700 clinics with advanced medical equipment.', collaboration: 'Looking for exclusive distribution for emerging diagnostic/ICU tech, joint training centers, co-creation of digital health packages, and OEM/ODM partnerships for localization.' },
  { name: 'PT Natural Hilife', type: 'Company', description: 'An established medical-device distributor for hospitals and healthcare institutions with advanced equipment from leading international manufacturers.', collaboration: 'Seeking exclusive Indonesian distribution for Chinese manufacturers, joint promotion for oncology/diagnostic tech, and co-registration support for regulatory approvals.' },
  { name: 'PT. Inter Raya', type: 'Company', description: 'Distributes specialized medical devices for orthopedic and surgical solutions, including advanced robotic-assisted knee replacement platforms.', collaboration: 'Exclusive partnerships for orthopedic robots and high-precision implants. OEM/ODM collaboration. Joint surgeon-training programs.' },
  { name: 'Weefer Indonesia', type: 'Company', description: 'A technology solutions provider and system integrator offering enterprise-grade services including HRIS, CRM, cloud infrastructure, and custom software development.', collaboration: 'Support Chinese companies setting up in Indonesia with HR, CX, ERP, and security solutions. Assist tech companies from China to expand their market in Indonesia.' },
  { name: 'PT Sat Nusapersada Tbk', type: 'Company', description: 'Indonesia\'s leading Electronics Manufacturing Services (EMS) provider, serving major global brands like Xiaomi, Huawei, Asus, and Sony.', collaboration: 'Open to partnerships with global electronics players for high-volume manufacturing and supply chain integration, particularly for new products like Apple AirTag.' },
];
