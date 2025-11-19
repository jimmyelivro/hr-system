import type { Brukare, Genomforeplan, BrukareDocument, BrukareNote } from '../types';

export const mockBrukare: Brukare[] = [
  {
    brukareId: 'brukare-001',
    fornamn: 'Anna',
    efternamn: 'Andersson',
    personnummer: '19850315-1234',
    preferredName: 'Anna',
    coverageType: '24_7',
    address: 'Storgatan 12',
    postalCode: '11234',
    city: 'Stockholm',
    phone: '070-123 45 67',
    email: 'anna.andersson@example.com',
    emergencyContactName: 'Per Andersson',
    emergencyContactPhone: '070-234 56 78',
    status: 'active',
    createdAt: new Date('2024-01-15'),
  },
  {
    brukareId: 'brukare-002',
    fornamn: 'Erik',
    efternamn: 'Eriksson',
    personnummer: '19920620-5678',
    coverageType: '24_7',
    address: 'Kungsgatan 45',
    postalCode: '41101',
    city: 'Göteborg',
    phone: '070-345 67 89',
    email: 'erik.eriksson@example.com',
    emergencyContactName: 'Maria Eriksson',
    emergencyContactPhone: '070-456 78 90',
    status: 'active',
    createdAt: new Date('2024-02-01'),
  },
  {
    brukareId: 'brukare-003',
    fornamn: 'Sofia',
    efternamn: 'Svensson',
    personnummer: '19780910-9012',
    preferredName: 'Sophie',
    coverageType: 'daytime_only',
    address: 'Drottninggatan 23',
    postalCode: '21101',
    city: 'Malmö',
    phone: '070-567 89 01',
    email: 'sofia.svensson@example.com',
    emergencyContactName: 'Lars Svensson',
    emergencyContactPhone: '070-678 90 12',
    status: 'active',
    createdAt: new Date('2023-11-10'),
  },
  {
    brukareId: 'brukare-004',
    fornamn: 'Johan',
    efternamn: 'Johansson',
    personnummer: '19881205-3456',
    coverageType: '24_7',
    address: 'Vasagatan 67',
    postalCode: '70101',
    city: 'Örebro',
    phone: '070-789 01 23',
    email: 'johan.johansson@example.com',
    emergencyContactName: 'Karin Johansson',
    emergencyContactPhone: '070-890 12 34',
    status: 'active',
    createdAt: new Date('2023-09-20'),
  },
  {
    brukareId: 'brukare-005',
    fornamn: 'Lisa',
    efternamn: 'Larsson',
    personnummer: '19950825-7890',
    coverageType: '24_7',
    address: 'Strandvägen 89',
    postalCode: '11456',
    city: 'Stockholm',
    phone: '070-901 23 45',
    email: 'lisa.larsson@example.com',
    emergencyContactName: 'Anders Larsson',
    emergencyContactPhone: '070-012 34 56',
    status: 'active',
    createdAt: new Date('2024-03-15'),
  },
];

export const mockGenomforeplaner: Genomforeplan[] = [
  {
    genomforeplanId: 'plan-001',
    brukareId: 'brukare-001',
    requiredCompetencies: [
      'Medicinsk delegering',
      'Lyftteknik',
      'Första hjälpen',
      'Diabeteskunskap',
    ],
    specialNeeds: `
      <p><strong>Medicinsk information:</strong> Diabetes typ 1, kräver regelbunden blodsockerkontroll och insulinadministrering.</p>
      <p><strong>Kommunikation:</strong> Använder bildstöd för kommunikation. Tydliga instruktioner och lugn miljö är viktigt.</p>
      <p><strong>Mobilitet:</strong> Elektrisk rullstol för längre sträckor. Behöver assistans vid förflyttningar.</p>
    `,
    updatedAt: new Date('2024-01-20'),
    updatedBy: 'Koordinator Maria Nilsson',
  },
  {
    genomforeplanId: 'plan-002',
    brukareId: 'brukare-002',
    requiredCompetencies: [
      'Lyftteknik',
      'Första hjälpen',
      'Epilepsikunskap',
    ],
    specialNeeds: `
      <p><strong>Medicinsk information:</strong> Epilepsi, medicinering enligt schema. Har anfallsfrihet sedan 2 år.</p>
      <p><strong>Aktiviteter:</strong> Tycker om att vara ute i naturen. Simning 2 gånger i veckan (kräver extra uppsikt).</p>
      <p><strong>Rutiner:</strong> Strukturerade dagar är viktigt. Förändringar ska meddelas i god tid.</p>
    `,
    updatedAt: new Date('2024-02-05'),
    updatedBy: 'Koordinator Maria Nilsson',
  },
  {
    genomforeplanId: 'plan-003',
    brukareId: 'brukare-003',
    requiredCompetencies: [
      'Första hjälpen',
      'Autism och kommunikation',
    ],
    specialNeeds: `
      <p><strong>Kommunikation:</strong> Autism, föredrar visuella scheman och tydlig struktur.</p>
      <p><strong>Sensoriska behov:</strong> Känslig för höga ljud och starka ljus. Lugnare miljöer föredras.</p>
      <p><strong>Intressen:</strong> Läsning, pussel, och teknologi. Kan arbeta självständigt med stöd.</p>
    `,
    updatedAt: new Date('2023-11-15'),
    updatedBy: 'Koordinator Maria Nilsson',
  },
  {
    genomforeplanId: 'plan-004',
    brukareId: 'brukare-004',
    requiredCompetencies: [
      'Medicinsk delegering',
      'Lyftteknik',
      'Första hjälpen',
      'Respiratorvård',
    ],
    specialNeeds: `
      <p><strong>Medicinsk information:</strong> Progressiv muskelsjukdom, använder respirator nattetid.</p>
      <p><strong>Mobilitet:</strong> Elektrisk rullstol, begränsad rörlighet i armar och händer.</p>
      <p><strong>Kommunikation:</strong> Använder datorbaserat kommunikationshjälpmedel.</p>
      <p><strong>Aktiviteter:</strong> Studierar på distans, behöver assistans med datoranvändning.</p>
    `,
    updatedAt: new Date('2023-09-25'),
    updatedBy: 'Koordinator Maria Nilsson',
  },
  {
    genomforeplanId: 'plan-005',
    brukareId: 'brukare-005',
    requiredCompetencies: [
      'Första hjälpen',
      'Lyftteknik',
      'Psykiatrisk kunskap',
    ],
    specialNeeds: `
      <p><strong>Psykiatrisk information:</strong> Bipolär sjukdom, stabil med medicinering.</p>
      <p><strong>Stöd:</strong> Behöver stöd med struktur i vardagen och planering av aktiviteter.</p>
      <p><strong>Aktiviteter:</strong> Tycker om musik och konst. Deltar i dagsverksamhet 3 dagar i veckan.</p>
      <p><strong>Rutiner:</strong> Viktigt med regelbundna rutiner och god nattsömn.</p>
    `,
    updatedAt: new Date('2024-03-20'),
    updatedBy: 'Koordinator Maria Nilsson',
  },
];

export const mockBrukareDocuments: BrukareDocument[] = [
  {
    documentId: 'doc-001',
    brukareId: 'brukare-001',
    filename: 'FK_Beslut_2024-01-15.pdf',
    filePath: '/documents/brukare-001/FK_Beslut_2024-01-15.pdf',
    documentType: 'fk_beslut',
    fileSize: 245678,
    uploadedAt: new Date('2024-01-15'),
    uploadedBy: 'Koordinator Maria Nilsson',
  },
  {
    documentId: 'doc-002',
    brukareId: 'brukare-001',
    filename: 'Läkarintyg_Diabetes_2024.pdf',
    filePath: '/documents/brukare-001/Läkarintyg_Diabetes_2024.pdf',
    documentType: 'medical_certificate',
    fileSize: 123456,
    uploadedAt: new Date('2024-01-18'),
    uploadedBy: 'Koordinator Maria Nilsson',
  },
  {
    documentId: 'doc-003',
    brukareId: 'brukare-002',
    filename: 'FK_Beslut_2024-02-01.pdf',
    filePath: '/documents/brukare-002/FK_Beslut_2024-02-01.pdf',
    documentType: 'fk_beslut',
    fileSize: 234567,
    uploadedAt: new Date('2024-02-01'),
    uploadedBy: 'Koordinator Maria Nilsson',
  },
];

export const mockBrukareNotes: BrukareNote[] = [
  {
    noteId: 'note-001',
    brukareId: 'brukare-001',
    content: `
      <p>Samtal med Anna och hennes föräldrar om sommarsemesterplanering.</p>
      <p>Anna vill resa till familjestugan i Dalarna 2 veckor i juli. Har diskuterat vilket stöd som behövs:</p>
      <ul>
        <li>2 assistenter som kan följa med (Johan och Emma har tackat ja)</li>
        <li>Mobilt diabetesutrustning</li>
        <li>Planera läkarbesök innan avresa</li>
      </ul>
      <p>Följ upp med FK angående assistansersättning under semesterperiod.</p>
    `,
    createdAt: new Date('2024-10-15'),
    createdBy: 'Koordinator Maria Nilsson',
  },
  {
    noteId: 'note-002',
    brukareId: 'brukare-001',
    content: `
      <p>Uppföljning av ny assistent Sara. Anna är mycket nöjd med samarbetet.</p>
      <p>Sara har snabbt lärt sig Annas rutiner och kommunicerar bra.</p>
    `,
    createdAt: new Date('2024-09-20'),
    createdBy: 'Koordinator Maria Nilsson',
  },
  {
    noteId: 'note-003',
    brukareId: 'brukare-002',
    content: `
      <p>Erik har börjat på ny simgrupp på tisdagar och torsdagar 18:00-19:00.</p>
      <p>Viktigt att assistenten är bekväm med vattenmiljö. Har meddelat alla assistenter.</p>
    `,
    createdAt: new Date('2024-10-01'),
    createdBy: 'Koordinator Maria Nilsson',
  },
];
