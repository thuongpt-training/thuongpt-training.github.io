// Toàn bộ nội dung website nằm ở file này — sửa chữ ở đây, không cần đụng vào giao diện.

export const profile = {
  brand: 'THUONGPT',
  name: 'Phạm Thị Thương',
  alias: 'Beata Phạm',
  title: 'Học tập & Phát triển Tổ chức (L&D – OD)',
  tagline: 'Đưa đào tạo thành hệ thống tạo năng lực vận hành, gắn với mục tiêu kinh doanh.',
  intro:
    'Hơn 13 năm làm Học tập & Phát triển qua 6 doanh nghiệp thuộc 5 ngành: IT, Fintech, Sản xuất, E-commerce, F&B — trong đó hơn 5 năm ở vai trò L&D Manager. Tôi chuẩn hóa đào tạo bằng khung năng lực, số hóa để vận hành và chứng minh hiệu quả bằng số liệu.',
  email: 'phamthuong.hr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mrs-pham-396b04171/',
  location: 'Đan Phượng, Hà Nội',
};

export const stats = [
  { value: '13+', label: 'năm kinh nghiệm L&D', note: 'qua 6 doanh nghiệp, 5 ngành' },
  { value: '5+', label: 'năm vai trò L&D Manager', note: 'Austdoor, Luvina, DTG' },
  { value: '3', label: 'chương trình đo được ROI', note: 'chứng minh bằng số liệu' },
  { value: '2', label: 'dự án AI thực tế', note: 'chuyển đổi văn hóa – hành vi' },
];

export const services = [
  {
    slug: 'tu-van-sme',
    icon: 'compass',
    tab: 'Tư vấn SME',
    title: 'Tư vấn giải pháp cho doanh nghiệp SME',
    desc: 'Xây dựng quy trình, hệ thống, đào tạo và đo lường hiệu suất cho doanh nghiệp vừa và nhỏ.',
    highlights: [
      'Đã tư vấn cấu trúc tổ chức – quy trình vận hành cho công ty công nghệ 150 người (Dolphin Technology).',
      'Tham gia xây dựng cơ chế lương 3P và đánh giá khung năng lực tại Five9.',
      'Giải pháp cải tiến hiệu suất theo từng nhóm nhân sự, đã triển khai cho khối Kinh doanh Tima.',
    ],
    items: [
      { title: 'Cấu trúc tổ chức & quy trình', desc: 'Tư vấn cấu trúc tổ chức và quy trình vận hành phù hợp quy mô doanh nghiệp.' },
      { title: 'Khung năng lực', desc: 'Xây dựng và áp dụng khung năng lực làm nền cho đánh giá và phát triển nhân sự.' },
      { title: 'Đào tạo nội bộ', desc: 'Thiết kế – vận hành hệ thống đào tạo cho doanh nghiệp vừa và nhỏ.' },
      { title: 'Đo lường hiệu suất', desc: 'Đánh giá, phân nhóm hiệu suất và đề xuất gói giải pháp cải tiến theo từng nhóm.' },
    ],
  },
  {
    slug: 'leadership-dao-tao-noi-bo',
    icon: 'leader',
    tab: 'Leadership & đào tạo nội bộ',
    title: 'Đào tạo – huấn luyện Leadership & hệ thống đào tạo nội bộ',
    desc: 'Huấn luyện kỹ năng lãnh đạo cho đội ngũ quản lý. Thiết kế hệ thống đào tạo nội bộ trực tiếp và trực tuyến.',
    highlights: [
      '4 khóa Leadership đã thiết kế và triển khai tại DTG.',
      'Chiến lược L&D 3 năm tại Luvina đang vận hành.',
      'Hệ thống đào tạo và nền tảng E-learning xây từ đầu tại Austdoor.',
    ],
    items: [
      { title: 'Leadership cho đội ngũ quản lý', desc: '12 chuyên đề, từ lãnh đạo hiệu suất cao đến dẫn dắt sự thay đổi.' },
      { title: 'Chương trình riêng cho cấp Giám đốc', desc: 'Thiết kế riêng cho Giám đốc – Phó Giám đốc Kinh doanh.' },
      { title: 'Lộ trình phát triển quản lý', desc: 'Lộ trình Mid-manager – Leader – Agile gắn với khung năng lực.' },
      { title: 'Giảng viên nội bộ (TTT)', desc: 'Đào tạo giảng viên nội bộ và thiết kế bài giảng, học trực tiếp hoặc E-learning.' },
    ],
  },
  {
    slug: 'trai-nghiem-nhan-su',
    icon: 'journey',
    tab: 'Trải nghiệm nhân sự',
    title: 'Thiết kế hành trình trải nghiệm nhân sự',
    desc: 'Giúp nhân viên có trải nghiệm tốt trong tổ chức, từ ngày đầu vào làm đến khi gắn bó lâu dài.',
    highlights: [
      'Dẫn dắt thiết lập Sứ mệnh – Tầm nhìn – Giá trị cốt lõi tại DTG.',
      '23 chương trình văn hóa doanh nghiệp tại Austdoor.',
      'Hơn 30 khóa văn hóa doanh nghiệp tại Tima.',
    ],
    items: [
      { title: 'Nền tảng văn hóa', desc: 'Thiết lập Sứ mệnh – Tầm nhìn – Giá trị cốt lõi; triển khai chương trình văn hóa doanh nghiệp.' },
      { title: 'Lộ trình phát triển', desc: 'Lộ trình phát triển nhân sự gắn với khung năng lực của từng vị trí.' },
      { title: 'Đội nhóm hiệu suất cao', desc: 'Xây dựng văn hóa đội nhóm hiệu suất cao theo từng phòng ban.' },
      { title: 'Đồng hành cùng thay đổi', desc: 'Dẫn dắt nhân sự qua chuyển đổi văn hóa và ứng dụng AI trong công việc.' },
    ],
  },
];

// Câu hỏi thường gặp, hiện ở cuối mỗi trang dịch vụ.
export const faqs = [
  { q: 'Bạn đã làm việc với những ngành nào?', a: 'Hơn 13 năm qua 6 doanh nghiệp thuộc 5 ngành: IT, Fintech, Sản xuất, E-commerce và F&B, cùng các dự án tư vấn cho đối tác bên ngoài.' },
  { q: 'Chương trình học trực tiếp hay trực tuyến?', a: 'Có cả hai hình thức. Chương trình có thể đứng lớp trực tiếp, học trực tuyến hoặc đưa lên nền tảng E-learning của doanh nghiệp.' },
  { q: 'Hiệu quả đào tạo được đo như thế nào?', a: 'Mục tiêu đào tạo được gắn với mục tiêu kinh doanh và đo bằng số liệu. Đã có 3 chương trình đo được đến cấp độ ROI.' },
];

export const capabilities = [
  { area: 'Thiết kế & vận hành hệ thống L&D', result: 'Chiến lược L&D 3 năm tại Luvina đang vận hành; hệ thống đào tạo và nền tảng E-learning xây từ đầu tại Austdoor.' },
  { area: 'Phát triển lãnh đạo', result: '4 khóa Leadership tại DTG; chương trình riêng cho Giám đốc – Phó Giám đốc Kinh doanh; lộ trình Mid-manager – Leader – Agile tại Luvina.' },
  { area: 'Quản trị hiệu suất', result: 'Đánh giá và phân nhóm hiệu suất khối Kinh doanh Tima, kèm gói giải pháp cải tiến theo từng nhóm; văn hóa đội nhóm hiệu suất cao.' },
  { area: 'Văn hóa & quản trị thay đổi', result: 'Dẫn dắt thiết lập Sứ mệnh – Tầm nhìn – Giá trị cốt lõi tại DTG; chuỗi chương trình văn hóa và các dự án Lean tại Austdoor.' },
  { area: 'Chuyển đổi số & AI trong đào tạo', result: 'Lộ trình AI 3 cấp độ tại DTG: cấp 1–2 đạt 100% nhân sự, cấp 3 có 3/11 dự án thành sản phẩm vận hành; thi nâng tay nghề nhà máy đưa lên phần mềm tại Austdoor.' },
  { area: 'Tư vấn nhân sự ngoài L&D', result: 'Tham gia xây dựng cơ chế lương 3P và đánh giá khung năng lực tại Five9; tư vấn cấu trúc tổ chức – quy trình vận hành cho Dolphin Technology (150 người).' },
];

export const certificate = {
  title: 'Tư vấn hỗ trợ doanh nghiệp',
  program: 'Hoàn thành chương trình nâng cao năng lực tư vấn hỗ trợ doanh nghiệp trên địa bàn Thành phố Hà Nội năm 2026.',
  facts: [
    { label: 'Lĩnh vực', value: 'Quản trị nhân sự và Phát triển tổ chức' },
    { label: 'Đơn vị cấp', value: 'Trung tâm Xúc tiến đầu tư và Hỗ trợ doanh nghiệp Hà Nội; Công ty CP Đào tạo và Phát triển Nhân tài (Talent Gene)' },
    { label: 'Thời gian', value: 'Tháng 10/2026' },
  ],
  image: {
    caption: 'Bản chứng nhận',
    alt: 'Chứng nhận hoàn thành chương trình tư vấn hỗ trợ doanh nghiệp, lĩnh vực Quản trị nhân sự và Phát triển tổ chức, cấp cho Phạm Thị Thương, tháng 10/2026',
  },
  ceremony: {
    caption: 'Nhận chứng nhận tại Lễ bế giảng chương trình đào tạo HANOI-TVV',
    alt: 'Phạm Thị Thương cầm chứng nhận tại Lễ bế giảng chương trình đào tạo HANOI-TVV',
  },
};

export const projects = [
  {
    tag: 'AI & chuyển đổi',
    org: 'DTG – Đức Tín Toàn Cầu',
    title: 'Lộ trình ứng dụng AI 3 cấp độ',
    desc: 'Thiết kế và triển khai chương trình AI cho toàn bộ nhân sự, đi từ nhận thức đến dự án thực tế.',
    results: ['Cấp 1–2: 100% nhân sự hoàn thành', 'Cấp 3: 11 dự án tham gia, 5 đạt giải triển vọng', '3 dự án thành sản phẩm đang vận hành'],
  },
  {
    tag: 'Văn hóa & lãnh đạo',
    org: 'DTG – Đức Tín Toàn Cầu',
    title: 'Sứ mệnh – Tầm nhìn – Giá trị cốt lõi & 4 khóa Leadership',
    desc: 'Dẫn dắt quá trình thiết lập nền tảng văn hóa và phát triển đội ngũ quản lý.',
    results: ['Thiết lập Sứ mệnh – Tầm nhìn – Giá trị cốt lõi', 'Thiết kế & triển khai 4 khóa Leadership', 'Chương trình riêng cho Giám đốc – PGĐ Kinh doanh'],
  },
  {
    tag: 'Đo lường ROI',
    org: 'Five9 → Napas, MB',
    title: 'Chương trình đào tạo đo được đến cấp độ ROI',
    desc: 'Đóng gói chương trình đào tạo và chuyển giao cho đối tác ngân hàng – tài chính.',
    results: ['Đóng gói và chuyển giao cho Napas, MB', 'Doanh thu chuyển giao vượt chi phí đầu tư', 'Đo được hiệu quả đến cấp độ ROI'],
  },
  {
    tag: 'Hệ thống L&D',
    org: 'Luvina (IT)',
    title: 'Chiến lược L&D 3 năm & khung năng lực',
    desc: 'Xây chiến lược đào tạo dài hạn gắn với lộ trình phát triển nhân sự công nghệ.',
    results: ['Chiến lược L&D 3 năm đang vận hành', 'Khung năng lực Developer và Project Manager', 'Lộ trình Mid-manager – Leader – Agile'],
  },
  {
    tag: 'Sản xuất & số hóa',
    org: 'Austdoor – ADG',
    title: 'Đánh giá – nâng tay nghề khối nhà máy',
    desc: 'Chuẩn hóa đánh giá tay nghề công nhân và số hóa toàn bộ hoạt động đào tạo.',
    results: ['Thi nâng tay nghề vận hành trên phần mềm', '23 chương trình văn hóa doanh nghiệp', 'Số hóa đào tạo trên E-learning, tham gia dự án Lean'],
  },
  {
    tag: 'Quản trị hiệu suất',
    org: 'Tima – G-Group (Fintech)',
    title: 'Phân nhóm hiệu suất khối Kinh doanh',
    desc: 'Đánh giá năng lực đội ngũ kinh doanh và đề xuất giải pháp cải tiến theo từng nhóm.',
    results: ['Gói giải pháp cải tiến theo từng nhóm', 'Xây dựng văn hóa đội nhóm hiệu suất cao', 'Hơn 30 khóa văn hóa doanh nghiệp'],
  },
];

// Chương trình đào tạo giới thiệu kèm poster ở trang chủ.
export const program = {
  title: 'Leadership',
  subtitle: 'Vững thân tâm – dẫn dắt đội ngũ xuất sắc',
  facts: [
    { label: 'Đơn vị', value: 'DTG Academy' },
    { label: 'Khai giảng', value: 'Tháng 9/2024' },
    { label: 'Đối tượng', value: 'Leader, Leader TT, Phó Leader' },
    { label: 'Vai trò', value: 'Giảng viên – Learning expert, Head of L&D' },
  ],
  benefits: [
    'Xác định và gắn kết mục tiêu cá nhân với mục tiêu tổ chức',
    'Có tâm thế vững vàng với nghề quản lý',
    'Tự tạo động lực và thúc đẩy động lực cho đội nhóm',
    'Tạo nền tảng vững chắc để xây dựng và dẫn dắt đội nhóm vượt trội',
  ],
  posterAlt: 'Poster khóa Leadership: Vững thân tâm – dẫn dắt đội ngũ xuất sắc, DTG Academy, khai giảng tháng 9/2024, Phạm Thương là một trong ba giảng viên',
};

export const consulting = [
  { org: 'Dolphin Technology', desc: 'Tư vấn cấu trúc tổ chức, quy trình vận hành, đào tạo nội bộ và lộ trình phát triển nhân sự cho công ty công nghệ 150 người.' },
  { org: 'Haplast', desc: 'Thiết kế đào tạo và triển khai dự án văn hóa nâng cao hiệu suất.' },
  { org: 'Minh Long', desc: 'Thiết kế và triển khai chương trình kỹ năng bán hàng B2B: đàm phán, thấu hiểu khách hàng tổ chức, quy trình bán hàng.' },
  { org: 'Napas, MB', desc: 'Chuyển giao chương trình đào tạo qua Five9, đo được hiệu quả đến cấp độ ROI.' },
];

export const topics = [
  {
    group: 'Lãnh đạo & quản lý',
    items: ['Lãnh đạo hiệu suất cao', 'Leadership (12 chuyên đề)', 'Xây dựng và áp dụng khung năng lực', 'Lãnh đạo dẫn dắt sự thay đổi', 'Lộ trình Mid-manager – Leader – Agile', 'Chương trình riêng cho Giám đốc – Phó Giám đốc Kinh doanh'],
  },
  {
    group: 'Năng lực tổ chức',
    items: ['Văn hóa doanh nghiệp', 'Sứ mệnh – Tầm nhìn – Giá trị cốt lõi', 'Văn hóa đội nhóm hiệu suất cao', 'Đánh giá – nâng tay nghề cho khối công nhân nhà máy', 'Đào tạo giảng viên nội bộ (TTT) và thiết kế bài giảng', 'Thiết kế – vận hành hệ thống đào tạo cho doanh nghiệp vừa và nhỏ'],
  },
  {
    group: 'Kinh doanh & công nghệ',
    items: ['Kỹ năng bán hàng B2B và phát triển đội ngũ kinh doanh: đàm phán, thấu hiểu khách hàng tổ chức, quy trình bán hàng', 'Ứng dụng AI tối ưu hiệu suất cá nhân và phòng ban', 'Lộ trình AI 3 cấp độ cho toàn bộ nhân sự', 'Tư duy hệ thống và thiết kế dữ liệu trước chuyển đổi số'],
  },
];

export const career = [
  { period: '5/2024 – nay', role: 'L&D Manager', org: 'DTG – Đức Tín Toàn Cầu (E-commerce)', highlight: 'Sứ mệnh – Tầm nhìn – Giá trị cốt lõi; 4 khóa Leadership; lộ trình AI 3 cấp độ cho toàn bộ nhân sự.' },
  { period: '2/2023 – 2024', role: 'L&D Manager', org: 'Luvina (IT)', highlight: 'Chiến lược L&D 3 năm; khung năng lực Developer và PM; đóng gói chương trình Leadership.' },
  { period: '3/2021 – 1/2023', role: 'L&D Manager', org: 'Austdoor – ADG (Sản xuất & Thương mại)', highlight: 'Nâng tay nghề khối nhà máy trên phần mềm; 23 chương trình văn hóa; số hóa đào tạo; dự án Lean.' },
  { period: '10/2019 – 2021', role: 'L&D Specialist', org: 'Tima – G-Group (Fintech)', highlight: 'Phân nhóm hiệu suất khối Kinh doanh; văn hóa đội nhóm hiệu suất cao; hơn 30 khóa văn hóa.' },
  { period: '6/2015 – 6/2019', role: 'L&D Specialist', org: 'Five9 Việt Nam (IT)', highlight: 'Chương trình đào tạo đo được ROI; cơ chế lương 3P và khung năng lực.' },
  { period: '3/2013 – 2015', role: 'Chuyên viên Nhân sự → Trưởng nhóm Đào tạo', org: 'TACO Việt Nam (F&B)', highlight: 'Hệ thống quản trị đào tạo, bộ đề sát hạch khối Sales; bộ 12 video chuẩn tác phong phục vụ.' },
];

export const education = [
  'Cử nhân Kinh tế, chuyên ngành Ngân hàng — ĐH Kinh tế Quốc dân',
  'Chuyên gia tư vấn Quản trị Nhân sự & Phát triển Tổ chức — K02, SCE chủ trì (2026)',
  'AI Master — MCI (2025)',
  'Learning Design — ATD (2020)',
  'Giám đốc Đào tạo — HRD Academy & CMG (2019)',
  'Giảng viên chuyên nghiệp; Thiết kế khóa học hiện đại — HSM (2019)',
];

export const tools = ['Vận hành LMS', 'E-learning cấp độ 4–5', 'Camtasia', 'Canva', 'CapCut', 'Kahoot', 'Mentimeter', 'Slido', 'ChatGPT', 'Claude', 'Gemini', 'NotebookLM'];

// Form khách hàng. Dán địa chỉ ứng dụng web Google Apps Script (kết thúc bằng /exec) vào đây.
// Để trống thì website không hiện form, các nút liên hệ vẫn mở email và LinkedIn.
export const leadEndpoint: string =
  import.meta.env.PUBLIC_LEAD_ENDPOINT ??
  'https://script.google.com/macros/s/AKfycbxT5pmQicQQyFOZDZlN6n_Fubd9wWroQTS7RqdqYlwQNoN0S-6RlKYj08nrjmeYzE8Y/exec';
