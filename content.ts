
import { NavLink, PolicyItem, Employee, FAQItem, ActivityItem, VideoItem, ShortVideo, StoryItem } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Trang chủ', href: '#', iconName: 'Home' },
  { name: 'Chính sách', href: '#policy', iconName: 'Shield' },
  { name: 'Di sản Hub', href: '#stories', iconName: 'MessageSquare' },
  { name: 'Thư viện', href: '#activities', iconName: 'Camera' },
  { name: 'Hỏi đáp', href: '#faq', iconName: 'HelpCircle' },
];

export const STORIES: StoryItem[] = [
  {
    id: "story-1",
    title: "Viên Gạch Đầu Tiên & Khát Vọng Phương Nam",
    summary: "Nhìn lại những ngày đầu gian khó, khi những viên gạch men đầu tiên rời lò nung mang theo niềm tin của bao thế hệ...",
    content: "Vào những năm thập niên 90, tại vùng đất Tân An nắng cháy, những con người đầu tiên của Phương Nam đã đặt những viên gạch nền móng. Công đoàn lúc bấy giờ chỉ là một nhóm nhỏ những người anh em chung tay góp sức. \n\nChúng tôi nhớ mãi những ca đêm trắng cùng nhau bên lò nung, những bát cháo ấm lòng giữa giờ nghỉ do các chị em Công đoàn tự tay chuẩn bị. Tinh thần ấy chính là 'ngọn lửa' giúp Phương Nam vượt qua mọi cơn bão thị trường để có được vị thế như ngày hôm nay. Câu chuyện về viên gạch đầu tiên không chỉ là về sản xuất, mà là về tình đồng chí, nghĩa đồng đội.",
    imageUrl: "https://i.postimg.cc/hjbVbn9L/story-1.png"
  },
  {
    id: "story-2",
    title: "Dấu Ấn Công Đoàn: Điểm Tựa Của Người Lao Động",
    summary: "Hành trình 35 năm không ngừng cải tiến chính sách, đảm bảo mỗi CBCNV đều cảm thấy được bảo vệ và tôn trọng...",
    content: "Tại Phương Nam, Công đoàn không chỉ là tổ chức, mà là người thân. Chúng tôi tự hào về những bước ngoặt trong thỏa ước lao động tập thể, những đợt điều chỉnh phụ cấp ca kíp mang lại sự an tâm cho anh em sản xuất. \n\nCó những câu chuyện thầm lặng về việc hỗ trợ mái ấm cho các gia dịch công nhân gặp khó khăn, hay những chương trình đào tạo kỹ năng giúp anh em thợ trẻ trở thành những nghệ nhân lành nghề. Sự lan tỏa của các chính sách nhân văn này đã tạo nên một sợi dây liên kết bền chặt, biến công ty thành ngôi nhà thứ hai đúng nghĩa.",
    imageUrl: "https://images.unsplash.com/photo-1521791136364-798a730bb361?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "story-3",
    title: "Ký Ức Những Mùa Hội Thao: Tinh Thần Phương Nam",
    summary: "Sức mạnh của chúng ta không chỉ nằm ở máy móc hiện đại, mà còn ở sự gắn kết mãnh liệt qua các hoạt động phong trào...",
    content: "Bóng đá, văn nghệ hay những buổi họp mặt kỷ niệm không đơn thuần là giải trí. Đó là nơi khoảng cách giữa Ban lãnh đạo và anh em công nhân được xóa nhòa. \n\nHình ảnh vị Giám đốc nắm tay anh công nhân cùng hát vang bài ca truyền thống trong đêm hội ngộ 35 năm là minh chứng rõ nhất cho văn hóa gắn kết. Những giá trị xưa cũ ấy vẫn đang tiếp tục lan tỏa, truyền lửa cho thế hệ trẻ hôm nay, nhắc nhở chúng ta rằng: Thành công của doanh nghiệp chỉ thực sự trọn vẹn khi mỗi cá nhân đều cảm thấy hạnh phúc và tự hào khi thuộc về Phương Nam Hub.",
    imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800"
  }
];

export const NEWS_TICKER: string[] = [
  "Cập nhật chế độ phụ cấp độc hại quý III/2024 theo quyết định số 45/QĐ-CĐPN.",
  "Công đoàn tỉnh thông báo hỗ trợ mái ấm công đoàn cho các hoàn cảnh khó khăn.",
  "Lịch kiểm tra sức khỏe định kỳ cho khối sản xuất bắt đầu từ thứ Hai tuần tới.",
  "Chúc mừng đội bóng chuyền nam đạt giải Nhất cụm thi đua số 2.",
];

export const POLICIES: PolicyItem[] = [
  {
    title: "Lương & Phụ cấp",
    desc: "Lương cơ bản, phụ cấp ca kíp, phụ cấp thâm niên và chuyên cần hàng tháng.",
    details: "1. Lương cơ bản: Theo hệ thống thang bảng lương đã đăng ký.\n2. Phụ cấp ca kíp: Tăng thêm 30% đối với ca đêm.\n3. Chuyên cần: Thưởng 500.000đ/tháng nếu không nghỉ không lý do.\n4. Thâm niên: Cộng thêm 1% lương cơ bản cho mỗi năm cống hiến.\n5. Tăng ca: Tính 150% ngày thường, 200% ngày nghỉ và 300% ngày Lễ/Tết.",
    documentUrl: "/documents/qd-luong-2024.pdf",
    iconName: "Banknote",
    code: "QĐ-05/LUONG",
    color: "bg-blue-50",
    accent: "text-blue-600",
    badge: "Mới"
  },
  {
    title: "Bảo hiểm & Phúc lợi",
    desc: "BHXH, BHYT, BHTN và gói bảo hiểm tai nạn 24/7 mở rộng.",
    details: "1. BHXH/BHYT/BHTN: Đóng đầy đủ theo luật lao động hiện hành trên 100% lương hợp đồng.\n2. Bảo hiểm tai nạn 24/7: Công ty mua thêm gói bảo hiểm mở rộng cho CBCNV với mức bồi thường lên đến 50 triệu đồng.\n3. Trợ cấp thất nghiệp: Hỗ trợ hồ sơ và thủ tục nhanh chóng.\n4. Phúc lợi thai sản: Quà tặng và hỗ trợ làm hồ sơ hưởng chế độ ngay tại văn phòng.",
    documentUrl: "/documents/phuc-loi-bhxh.pdf",
    iconName: "ShieldCheck",
    code: "QĐ-01/BH",
    color: "bg-red-50",
    accent: "text-red-600",
    badge: "Hot"
  },
  {
    title: "Chế độ sức khỏe",
    desc: "Khám định kỳ 1 năm/lần, hỗ trợ thuốc men cơ bản và sơ cứu tại chỗ.",
    details: "1. Khám sức khỏe định kỳ: Tổ chức tại bệnh viện uy tín vào quý 4 hàng năm.\n2. Khám chuyên sâu: Hỗ trợ 20% chi phí nếu phát hiện bệnh nghề nghiệp.\n3. Tủ thuốc nội bộ: Cung cấp thuốc cảm, đau đầu, tiêu hóa miễn phí tại trạm y tế xưởng.\n4. Sơ cứu 24/7: Có nhân viên y tế trực ca đảm bảo an toàn lao động.",
    documentUrl: "/documents/quy-dinh-y-te.pdf",
    iconName: "HeartPulse",
    code: "QĐ-12/YT",
    color: "bg-green-50",
    accent: "text-green-600"
  },
  {
    title: "Quà tặng lễ tết",
    desc: "Quà sinh nhật, hỗ trợ hiếu hỷ, quà Tết và Trung thu cho con em.",
    details: "1. Sinh nhật: Voucher mua sắm trị giá 200.000đ.\n2. Hiếu hỷ: Hỗ trợ 1.000.000đ cho tứ thân phụ mẫu và bản thân.\n3. Quà Tết: Giỏ quà và tiền mặt theo quy định hàng năm.\n4. Quốc tế thiếu nhi/Trung thu: Quà tặng đồ chơi và bánh cho tất cả con em CBCNV dưới 15 tuổi.",
    documentUrl: "/documents/che-do-le-tet.pdf",
    iconName: "Gift",
    code: "QĐ-09/QT",
    color: "bg-orange-50",
    accent: "text-orange-600"
  }
];

export const STARS: Employee[] = [
  {
    name: "Nguyễn Văn Hùng",
    role: "Trưởng ca Sản xuất",
    dept: "Xưởng Men B",
    img: "/images/staff-1.png",
    quote: "Sáng kiến cải tiến quy trình đóng bao đã giúp giảm 15% thời gian chờ đợi. Cảm ơn Công đoàn."
  },
  {
    name: "Trần Thị Lan",
    role: "Chuyên viên KCS",
    dept: "Khối Văn phòng",
    img: "/images/staff-2.png",
    quote: "Gắn kết là chìa khóa. Các hoạt động văn thể mỹ đã giúp tôi tìm thấy những người bạn tuyệt vời.",
    isFeatured: true
  },
  {
    name: "Lê Minh Tuấn",
    role: "Kỹ thuật viên Cơ điện",
    dept: "Tổ Bảo trì",
    img: "/images/staff-3.png",
    quote: "Sự hỗ trợ kịp thời của Công đoàn lúc gia đình gặp khó khăn là động lực lớn nhất của tôi."
  }
];

// Tạo 48 ảnh (mỗi category 12 ảnh)
const catKeys: ActivityItem['category'][] = ['social', 'sports', 'events', 'daily'];
const catNames: Record<string, string> = {
  social: "Sinh hoạt CĐ",
  sports: "Hoạt động Thể thao",
  events: "Sự kiện & Lễ hội",
  daily: "Đời thường"
};

export const ACTIVITIES: ActivityItem[] = Array.from({ length: 48 }, (_, i) => {
  const catIndex = Math.floor(i / 12);
  const category = catKeys[catIndex];
  return {
    url: `/images/act-${i + 1}.png`,
    title: `${catNames[category]} #${(i % 12) + 1}`,
    type: (i % 5 === 0) ? 'vid' : 'img',
    category: category
  };
});

export const INITIAL_MEMORY_SHORTS: ShortVideo[] = [
  {
    id: "short-1",
    title: "Khoảnh khắc Lễ kỷ niệm 35 năm thành lập",
    author: "Công đoàn Hub",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Love",
    thumbnail: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
    duration: "2:15"
  },
  {
    id: "short-2",
    title: "Phóng sự: Một ngày tại xưởng sản xuất Phương Nam",
    author: "Kỷ Niệm Team",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=KyNiem",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800",
    duration: "1:49"
  },
  {
    id: "short-3",
    title: "Hội thao Công nhân viên chức lao động 2024",
    author: "Hội Thao 247",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sport",
    thumbnail: "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80&w=800",
    duration: "1:13"
  }
];

export const FAQS: FAQItem[] = [
  { category: 'salary', q: "Lương hàng tháng được chi trả vào ngày nào?", a: "Theo quy định, lương sẽ được chuyển vào tài khoản cá nhân của CBCNV vào ngày 05 hàng tháng. Nếu ngày 05 rơi vào Chủ nhật hoặc ngày Lễ, lương sẽ được chi trả vào ngày làm việc trước đó." },
  { category: 'salary', q: "Cách tính lương tăng ca vào ngày nghỉ lễ như thế nào?", a: "Làm việc vào ngày nghỉ Lễ, Tết có hưởng lương, CBCNV sẽ được hưởng ít nhất bằng 300% lương ngày bình thường (chưa kể tiền lương ngày lễ đó)." },
  { category: 'insurance', q: "Tôi muốn xin nghỉ phép dài hạn vì lý do gia đình, cần thủ tục gì?", a: "Cần gửi đơn cho quản lý trước 10 ngày. Công đoàn hỗ trợ thủ tục BHXH nếu nghỉ trên 14 ngày không hưởng lương để bảo lưu quyền lợi bảo hiểm." },
  { category: 'insurance', q: "Làm sao để nhận tiền trợ cấp thất nghiệp khi nghỉ việc?", a: "Bạn cần chuẩn bị hồ sơ gồm: Quyết định thôi việc, Sổ BHXH đã chốt và nộp tại Trung tâm dịch vụ việc làm trong vòng 3 tháng kể từ ngày chấm dứt HĐLD." },
  { category: 'contract', q: "Thời gian thử việc tối đa tại công ty là bao lâu?", a: "Đối với vị trí chuyên môn kỹ thuật cao là 60 ngày, vị trí yêu cầu trình độ cao đẳng/trung cấp là 30 ngày, và các công việc khác là 06 ngày làm việc." },
  { category: 'contract', q: "Cần báo trước bao nhiêu ngày khi muốn xin nghỉ việc?", a: "Theo Luật lao động, Hợp đồng không xác định thời hạn cần báo trước 45 ngày; Hợp đồng từ 12-36 tháng báo trước 30 ngày; Hợp đồng dưới 12 tháng báo trước 03 ngày làm việc." },
  { category: 'health', q: "Công ty tổ chức khám sức khỏe định kỳ vào thời gian nào?", a: "Hoạt động khám sức khỏe định kỳ được tổ chức tập trung vào Quý 4 hàng năm tại các bệnh viện uy tín liên kết với Công ty." },
  { category: 'health', q: "Nếu gặp tai nạn lao động, tôi cần báo cho ai đầu tiên?", a: "Hãy báo ngay cho Trưởng ca hoặc an toàn viên tại xưởng. Sau đó, nhân viên y tế sẽ sơ cứu và Công đoàn sẽ hỗ trợ làm thủ tục giám định, hưởng chế độ tai nạn lao động." },
  { category: 'benefits', q: "Quà Tết và Trung thu cho con em CBCNV nhận ở đâu?", a: "Các phần quà sẽ được đại diện Công đoàn bộ phận trao tận tay anh chị em tại xưởng hoặc văn phòng vào tuần lễ trước ngày hội." },
  { category: 'benefits', q: "Mức hỗ trợ hiếu hỷ của Công đoàn hiện nay là bao nhiêu?", a: "Hiện tại, Công đoàn hỗ trợ 1.000.000đ cho các trường hợp kết hôn (bản thân) và hiếu (tứ thân phụ mẫu, vợ/chồng, con)." },
  { category: 'other', q: "Làm sao để đăng ký vào tổ chức Công đoàn?", a: "Điền đơn tại văn phòng Công đoàn hoặc đăng ký trực tuyến qua form 'Gia nhập ngay'. Phí đoàn viên là 1% lương cơ bản dùng để tổ chức các hoạt động chăm lo đời sống cho chính bạn." },
];

export const VIDEO_PLAYLIST: VideoItem[] = [
  { id: "OnOKohOaQXw", title: "Giải pháp AI cho doanh nghiệp - Trợ lý AIVA", duration: "05:00" },
  { id: "p0ZOfj9wN3w", title: "Hướng dẫn sử dụng trợ lý ảo nội bộ", duration: "03:45" },
];
