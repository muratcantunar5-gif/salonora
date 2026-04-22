import type { Salon, Staff, Service, ServiceCategory, SalonHour, Review, User, Appointment } from "@/types";

// ─── Salons ───────────────────────────────────────────────────────────────────
export const MOCK_SALONS: Salon[] = [
  {
    id: "salon-1",
    slug: "elvan-guzellik-salonu-istanbul",
    name: "Elvan Güzellik Salonu",
    status: "ACTIVE",
    isVerified: true,
    isFeatured: true,
    ownerId: "owner-1",
    city: "İstanbul",
    district: "Beşiktaş",
    address: "Sinanpaşa Mah. Çırağan Cad. No:12, Beşiktaş, İstanbul",
    phone: "+90 212 555 01 01",
    email: "info@elvanbeauty.com",
    about:
      "1998'den bu yana İstanbul'un kalbinde hizmet veren Elvan Güzellik Salonu, uluslararası eğitimli uzman kadrosuyla saç, makyaj ve güzellik hizmetlerini tek çatı altında sunmaktadır. Her müşterimize özel tasarlanmış kişisel güzellik deneyimi sunuyoruz.",
    coverImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80",
    ],
    avgRating: 4.8,
    reviewCount: 247,
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2024-11-20"),
  },
  {
    id: "salon-2",
    slug: "milano-kuafor-nisantasi",
    name: "Milano Kuaför",
    status: "ACTIVE",
    isVerified: true,
    isFeatured: true,
    ownerId: "owner-2",
    city: "İstanbul",
    district: "Nişantaşı",
    address: "Valikonağı Cad. No:48/A, Nişantaşı, İstanbul",
    phone: "+90 212 555 02 02",
    email: "merhaba@milanokuafor.com",
    about:
      "Milano Kuaför olarak İtalyan ekolünü İstanbul'a taşıyoruz. Ombre, balayage ve modern kesim tekniklerinde uzmanlaşmış ekibimizle saçlarınıza yeni bir kimlik kazandırıyoruz.",
    coverImage: "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",
      "https://images.unsplash.com/photo-1580618432025-95bd5c2e2898?w=600&q=80",
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&q=80",
    ],
    avgRating: 4.9,
    reviewCount: 312,
    createdAt: new Date("2023-03-10"),
    updatedAt: new Date("2024-12-01"),
  },
  {
    id: "salon-3",
    slug: "anka-kuafor-ankara",
    name: "Anka Kuaför & Güzellik",
    status: "ACTIVE",
    isVerified: true,
    isFeatured: false,
    ownerId: "owner-3",
    city: "Ankara",
    district: "Çankaya",
    address: "Tunalı Hilmi Cad. No:87, Çankaya, Ankara",
    phone: "+90 312 555 03 03",
    email: "info@ankakuafor.com",
    about:
      "Ankara'nın Tunalı Hilmi caddesinde 15 yıldır hizmet veren Anka Kuaför, profesyonel saç ve güzellik hizmetleriyle müşteri memnuniyetini ön planda tutmaktadır.",
    coverImage: "https://images.unsplash.com/photo-1453396450673-3fe83d2db2c4?w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
      "https://images.unsplash.com/photo-1610046810218-0c7d3e5e11a6?w=600&q=80",
    ],
    avgRating: 4.6,
    reviewCount: 189,
    createdAt: new Date("2023-05-20"),
    updatedAt: new Date("2024-10-15"),
  },
  {
    id: "salon-4",
    slug: "deniz-kuafor-izmir",
    name: "Deniz Kuaför",
    status: "ACTIVE",
    isVerified: true,
    isFeatured: true,
    ownerId: "owner-4",
    city: "İzmir",
    district: "Konak",
    address: "Kıbrıs Şehitleri Cad. No:23, Konak, İzmir",
    phone: "+90 232 555 04 04",
    email: "deniz@denizkuafor.com",
    about:
      "İzmir'in canlı ruhunu saçlarınıza yansıtıyoruz. Deniz Kuaför olarak modern teknikler ve özgün yaklaşımımızla her müşterimize eşsiz bir deneyim sunuyoruz.",
    coverImage: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80",
      "https://images.unsplash.com/photo-1582095133179-bfd08e2530d4?w=600&q=80",
    ],
    avgRating: 4.7,
    reviewCount: 156,
    createdAt: new Date("2023-07-01"),
    updatedAt: new Date("2024-11-30"),
  },
  {
    id: "salon-5",
    slug: "prestige-hair-studio-bursa",
    name: "Prestige Hair Studio",
    status: "ACTIVE",
    isVerified: false,
    isFeatured: false,
    ownerId: "owner-5",
    city: "Bursa",
    district: "Osmangazi",
    address: "Heykel Meydanı No:5, Osmangazi, Bursa",
    phone: "+90 224 555 05 05",
    email: "prestige@hairstudio.com",
    about:
      "Bursa'nın merkezinde modern ve şık atmosferimizle saç bakımı, renklendirme ve özel günler için stil hizmetleri sunuyoruz.",
    coverImage: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=600&q=80",
    ],
    avgRating: 4.4,
    reviewCount: 98,
    createdAt: new Date("2023-09-15"),
    updatedAt: new Date("2024-09-20"),
  },
  {
    id: "salon-6",
    slug: "akdeniz-kuafor-antalya",
    name: "Akdeniz Kuaför",
    status: "ACTIVE",
    isVerified: true,
    isFeatured: false,
    ownerId: "owner-6",
    city: "Antalya",
    district: "Muratpaşa",
    address: "Cumhuriyet Cad. No:112, Muratpaşa, Antalya",
    phone: "+90 242 555 06 06",
    email: "info@akdenizkuafor.com",
    about:
      "Akdeniz'in güneşini saçlarınıza taşıyan Akdeniz Kuaför, 10 yılı aşkın deneyimiyle profesyonel hizmet sunmaktadır.",
    coverImage: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800&q=80",
    galleryImages: [],
    avgRating: 4.5,
    reviewCount: 134,
    createdAt: new Date("2023-11-01"),
    updatedAt: new Date("2024-10-10"),
  },
  {
    id: "salon-7",
    slug: "stil-merkezi-tekirdag",
    name: "Stil Merkezi",
    status: "ACTIVE",
    isVerified: false,
    isFeatured: false,
    ownerId: "owner-7",
    city: "Tekirdağ",
    district: "Süleymanpaşa",
    address: "İstasyon Mah. Atatürk Cad. No:34, Süleymanpaşa, Tekirdağ",
    phone: "+90 282 555 07 07",
    email: "stilmerkezi@email.com",
    about:
      "Tekirdağ'da modern kuaförlük hizmetleri sunan Stil Merkezi, uygun fiyatları ve kaliteli hizmetiyle öne çıkmaktadır.",
    coverImage: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80",
    galleryImages: [],
    avgRating: 4.3,
    reviewCount: 67,
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-08-15"),
  },
  {
    id: "salon-8",
    slug: "lux-hair-salon-istanbul-kadikoy",
    name: "Lux Hair Salon",
    status: "ACTIVE",
    isVerified: true,
    isFeatured: true,
    ownerId: "owner-1",
    city: "İstanbul",
    district: "Kadıköy",
    address: "Moda Cad. No:62/B, Kadıköy, İstanbul",
    phone: "+90 216 555 08 08",
    email: "lux@luxhairsalon.com",
    about:
      "Kadıköy'ün kalbi Moda'da hizmet veren Lux Hair Salon, sanatsal saç tasarımı ve premium bakım hizmetleriyle İstanbul'un en gözde salonlarından biridir.",
    coverImage: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
    ],
    avgRating: 4.9,
    reviewCount: 421,
    createdAt: new Date("2022-06-01"),
    updatedAt: new Date("2024-12-05"),
  },
];

// ─── Services ─────────────────────────────────────────────────────────────────
export const MOCK_SERVICES: Service[] = [
  // Salon 1
  { id: "svc-1-1", salonId: "salon-1", categoryId: "cat-1-1", name: "Saç Kesimi", description: "Yüz şeklinize özel saç kesimi", price: 250, duration: 45, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-1-2", salonId: "salon-1", categoryId: "cat-1-1", name: "Fön", description: "Şekil veren profesyonel fön", price: 150, duration: 30, prepBuffer: 0, cleanupBuffer: 0, isActive: true },
  { id: "svc-1-3", salonId: "salon-1", categoryId: "cat-1-2", name: "Saç Boyama", description: "Tek renk tam boya uygulaması", price: 450, duration: 90, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  { id: "svc-1-4", salonId: "salon-1", categoryId: "cat-1-2", name: "Ombre", description: "Doğal görünümlü ombre tekniği", price: 750, duration: 120, prepBuffer: 10, cleanupBuffer: 15, isActive: true },
  { id: "svc-1-5", salonId: "salon-1", categoryId: "cat-1-2", name: "Röfle", description: "Işıltılı röfle uygulaması", price: 600, duration: 100, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  { id: "svc-1-6", salonId: "salon-1", categoryId: "cat-1-3", name: "Keratin Bakım", description: "Uzun süreli keratin bakım ve düzleştirme", price: 1200, duration: 150, prepBuffer: 0, cleanupBuffer: 15, isActive: true },
  { id: "svc-1-7", salonId: "salon-1", categoryId: "cat-1-3", name: "Saç Bakımı", description: "Nemlendirici derin bakım maskesi", price: 300, duration: 45, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-1-8", salonId: "salon-1", categoryId: "cat-1-4", name: "Gelin Başı", description: "Özel gün için profesyonel gelin saçı", price: 1500, duration: 120, prepBuffer: 15, cleanupBuffer: 15, isActive: true },
  // Salon 2
  { id: "svc-2-1", salonId: "salon-2", categoryId: "cat-2-1", name: "Saç Kesimi", price: 300, duration: 45, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-2-2", salonId: "salon-2", categoryId: "cat-2-1", name: "Fön", price: 200, duration: 30, prepBuffer: 0, cleanupBuffer: 0, isActive: true },
  { id: "svc-2-3", salonId: "salon-2", categoryId: "cat-2-2", name: "Balayage", description: "Doğal ışıltılı balayage tekniği", price: 900, duration: 120, prepBuffer: 10, cleanupBuffer: 15, isActive: true },
  { id: "svc-2-4", salonId: "salon-2", categoryId: "cat-2-2", name: "Ombre", price: 850, duration: 120, prepBuffer: 10, cleanupBuffer: 15, isActive: true },
  { id: "svc-2-5", salonId: "salon-2", categoryId: "cat-2-3", name: "Keratin Bakım", price: 1400, duration: 150, prepBuffer: 0, cleanupBuffer: 15, isActive: true },
  { id: "svc-2-6", salonId: "salon-2", categoryId: "cat-2-4", name: "Gelin Başı", price: 2000, duration: 150, prepBuffer: 15, cleanupBuffer: 15, isActive: true },
  // Salon 3
  { id: "svc-3-1", salonId: "salon-3", categoryId: "cat-3-1", name: "Saç Kesimi", price: 180, duration: 40, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-3-2", salonId: "salon-3", categoryId: "cat-3-1", name: "Çocuk Tıraşı", price: 100, duration: 30, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-3-3", salonId: "salon-3", categoryId: "cat-3-1", name: "Sakal Tıraşı", price: 120, duration: 30, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-3-4", salonId: "salon-3", categoryId: "cat-3-2", name: "Saç Boyama", price: 380, duration: 90, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  { id: "svc-3-5", salonId: "salon-3", categoryId: "cat-3-2", name: "Röfle", price: 500, duration: 100, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  // Salon 4-8 basic
  { id: "svc-4-1", salonId: "salon-4", categoryId: "cat-4-1", name: "Saç Kesimi", price: 220, duration: 45, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-4-2", salonId: "salon-4", categoryId: "cat-4-1", name: "Fön", price: 160, duration: 30, prepBuffer: 0, cleanupBuffer: 0, isActive: true },
  { id: "svc-4-3", salonId: "salon-4", categoryId: "cat-4-2", name: "Saç Boyama", price: 420, duration: 90, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  { id: "svc-4-4", salonId: "salon-4", categoryId: "cat-4-2", name: "Ombre", price: 700, duration: 120, prepBuffer: 10, cleanupBuffer: 15, isActive: true },
  { id: "svc-5-1", salonId: "salon-5", categoryId: "cat-5-1", name: "Saç Kesimi", price: 200, duration: 45, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-5-2", salonId: "salon-5", categoryId: "cat-5-2", name: "Saç Boyama", price: 400, duration: 90, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  { id: "svc-5-3", salonId: "salon-5", categoryId: "cat-5-1", name: "Fön", price: 150, duration: 30, prepBuffer: 0, cleanupBuffer: 0, isActive: true },
  { id: "svc-6-1", salonId: "salon-6", categoryId: "cat-6-1", name: "Saç Kesimi", price: 190, duration: 40, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-6-2", salonId: "salon-6", categoryId: "cat-6-2", name: "Saç Boyama", price: 350, duration: 90, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  { id: "svc-6-3", salonId: "salon-6", categoryId: "cat-6-1", name: "Sakal Tıraşı", price: 100, duration: 25, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-7-1", salonId: "salon-7", categoryId: "cat-7-1", name: "Saç Kesimi", price: 150, duration: 40, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-7-2", salonId: "salon-7", categoryId: "cat-7-1", name: "Çocuk Tıraşı", price: 90, duration: 25, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-8-1", salonId: "salon-8", categoryId: "cat-8-1", name: "Saç Kesimi", price: 350, duration: 45, prepBuffer: 0, cleanupBuffer: 5, isActive: true },
  { id: "svc-8-2", salonId: "salon-8", categoryId: "cat-8-1", name: "Fön", price: 250, duration: 30, prepBuffer: 0, cleanupBuffer: 0, isActive: true },
  { id: "svc-8-3", salonId: "salon-8", categoryId: "cat-8-2", name: "Saç Boyama", price: 550, duration: 90, prepBuffer: 10, cleanupBuffer: 10, isActive: true },
  { id: "svc-8-4", salonId: "salon-8", categoryId: "cat-8-2", name: "Ombre", price: 950, duration: 120, prepBuffer: 10, cleanupBuffer: 15, isActive: true },
  { id: "svc-8-5", salonId: "salon-8", categoryId: "cat-8-3", name: "Gelin Başı", price: 1800, duration: 150, prepBuffer: 15, cleanupBuffer: 15, isActive: true },
  { id: "svc-8-6", salonId: "salon-8", categoryId: "cat-8-3", name: "Keratin Bakım", price: 1500, duration: 150, prepBuffer: 0, cleanupBuffer: 15, isActive: true },
];

export const MOCK_SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: "cat-1-1", salonId: "salon-1", name: "Kesim & Şekillendirme", sortOrder: 1 },
  { id: "cat-1-2", salonId: "salon-1", name: "Renklendirme", sortOrder: 2 },
  { id: "cat-1-3", salonId: "salon-1", name: "Bakım & Tretman", sortOrder: 3 },
  { id: "cat-1-4", salonId: "salon-1", name: "Özel Günler", sortOrder: 4 },
  { id: "cat-2-1", salonId: "salon-2", name: "Kesim & Şekillendirme", sortOrder: 1 },
  { id: "cat-2-2", salonId: "salon-2", name: "Renklendirme", sortOrder: 2 },
  { id: "cat-2-3", salonId: "salon-2", name: "Bakım", sortOrder: 3 },
  { id: "cat-2-4", salonId: "salon-2", name: "Özel Günler", sortOrder: 4 },
  { id: "cat-3-1", salonId: "salon-3", name: "Kesim & Tıraş", sortOrder: 1 },
  { id: "cat-3-2", salonId: "salon-3", name: "Renklendirme", sortOrder: 2 },
  { id: "cat-4-1", salonId: "salon-4", name: "Kesim & Şekillendirme", sortOrder: 1 },
  { id: "cat-4-2", salonId: "salon-4", name: "Renklendirme", sortOrder: 2 },
  { id: "cat-5-1", salonId: "salon-5", name: "Kesim & Şekillendirme", sortOrder: 1 },
  { id: "cat-5-2", salonId: "salon-5", name: "Renklendirme", sortOrder: 2 },
  { id: "cat-6-1", salonId: "salon-6", name: "Kesim & Tıraş", sortOrder: 1 },
  { id: "cat-6-2", salonId: "salon-6", name: "Renklendirme", sortOrder: 2 },
  { id: "cat-7-1", salonId: "salon-7", name: "Kesim & Tıraş", sortOrder: 1 },
  { id: "cat-8-1", salonId: "salon-8", name: "Kesim & Şekillendirme", sortOrder: 1 },
  { id: "cat-8-2", salonId: "salon-8", name: "Renklendirme", sortOrder: 2 },
  { id: "cat-8-3", salonId: "salon-8", name: "Özel Günler & Bakım", sortOrder: 3 },
];

// ─── Staff ────────────────────────────────────────────────────────────────────
export const MOCK_STAFF: Staff[] = [
  { id: "staff-1-1", salonId: "salon-1", name: "Elif Kaya", title: "Baş Stilist", bio: "15 yıllık deneyim, Paris ve Milano eğitimli", photo: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&q=80", isActive: true },
  { id: "staff-1-2", salonId: "salon-1", name: "Meryem Arslan", title: "Renk Uzmanı", bio: "Balayage ve ombre konusunda uzman", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80", isActive: true },
  { id: "staff-1-3", salonId: "salon-1", name: "Zeynep Çelik", title: "Stilist", bio: "Özel gün saçları ve modern kesim uzmanı", photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200&q=80", isActive: true },
  { id: "staff-2-1", salonId: "salon-2", name: "Can Yıldız", title: "Kurucu Stilist", bio: "Milano'da eğitim almış 20 yıllık deneyim", photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80", isActive: true },
  { id: "staff-2-2", salonId: "salon-2", name: "Selin Doğan", title: "Renk Sanatçısı", photo: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=200&q=80", isActive: true },
  { id: "staff-3-1", salonId: "salon-3", name: "Ahmet Şahin", title: "Usta Berber", bio: "Geleneksel ve modern tıraş ustası", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80", isActive: true },
  { id: "staff-3-2", salonId: "salon-3", name: "Fatma Yılmaz", title: "Stilist", photo: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=200&q=80", isActive: true },
  { id: "staff-4-1", salonId: "salon-4", name: "Deniz Akay", title: "Baş Stilist", photo: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=200&q=80", isActive: true },
  { id: "staff-5-1", salonId: "salon-5", name: "Burak Kılıç", title: "Stilist", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", isActive: true },
  { id: "staff-6-1", salonId: "salon-6", name: "Ayşe Demir", title: "Stilist", photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80", isActive: true },
  { id: "staff-7-1", salonId: "salon-7", name: "Mehmet Öztürk", title: "Kuaför", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80", isActive: true },
  { id: "staff-8-1", salonId: "salon-8", name: "Lara Aydın", title: "Baş Stilist", bio: "Sanat akademisi mezunu, 12 yıl deneyim", photo: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=200&q=80", isActive: true },
  { id: "staff-8-2", salonId: "salon-8", name: "Serra Koç", title: "Renk Uzmanı", photo: "https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=200&q=80", isActive: true },
];

// ─── Salon Hours ───────────────────────────────────────────────────────────────
export function getSalonHours(salonId: string): SalonHour[] {
  const standard = [
    { id: `${salonId}-h1`, salonId, dayOfWeek: 1, isOpen: true, openTime: "09:00", closeTime: "20:00" },
    { id: `${salonId}-h2`, salonId, dayOfWeek: 2, isOpen: true, openTime: "09:00", closeTime: "20:00" },
    { id: `${salonId}-h3`, salonId, dayOfWeek: 3, isOpen: true, openTime: "09:00", closeTime: "20:00" },
    { id: `${salonId}-h4`, salonId, dayOfWeek: 4, isOpen: true, openTime: "09:00", closeTime: "20:00" },
    { id: `${salonId}-h5`, salonId, dayOfWeek: 5, isOpen: true, openTime: "09:00", closeTime: "20:00" },
    { id: `${salonId}-h6`, salonId, dayOfWeek: 6, isOpen: true, openTime: "10:00", closeTime: "18:00" },
    { id: `${salonId}-h0`, salonId, dayOfWeek: 0, isOpen: false, openTime: "10:00", closeTime: "18:00" },
  ];
  return standard;
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
export const MOCK_REVIEWS: Review[] = [
  {
    id: "rev-1", salonId: "salon-1", userId: "user-customer-1", appointmentId: "appt-past-1",
    rating: 5, comment: "Elif Hanım harikalar yaratıyor! Saçlarım çok güzel oldu, kesinlikle tavsiye ederim.", isPublished: true,
    createdAt: new Date("2024-11-15"),
    user: { id: "user-customer-1", name: "Ayşe T.", email: "ayse@example.com", role: "CUSTOMER", createdAt: new Date() }
  },
  {
    id: "rev-2", salonId: "salon-1", userId: "user-customer-2", appointmentId: "appt-past-2",
    rating: 5, comment: "Yıllardır gidiyorum, her seferinde aynı kalite. Fiyat performans açısından mükemmel.", isPublished: true,
    createdAt: new Date("2024-11-20"),
    user: { id: "user-customer-2", name: "Fatma K.", email: "fatma@example.com", role: "CUSTOMER", createdAt: new Date() }
  },
  {
    id: "rev-3", salonId: "salon-2", userId: "user-customer-1", appointmentId: "appt-past-3",
    rating: 5, comment: "Can Bey'in eli gerçekten çok hafif. Balayage hayalimdeki gibi çıktı!", isPublished: true,
    ownerReply: "Teşekkürler, sizi tekrar bekliyoruz! 🌸",
    createdAt: new Date("2024-12-01"),
    user: { id: "user-customer-1", name: "Ayşe T.", email: "ayse@example.com", role: "CUSTOMER", createdAt: new Date() }
  },
  {
    id: "rev-4", salonId: "salon-8", userId: "user-customer-2", appointmentId: "appt-past-4",
    rating: 5, comment: "Moda'nın en iyi salonu bu. Lara Hanım harika bir stilist!", isPublished: true,
    createdAt: new Date("2024-12-03"),
    user: { id: "user-customer-2", name: "Fatma K.", email: "fatma@example.com", role: "CUSTOMER", createdAt: new Date() }
  },
];

// ─── Demo Users (for display only, actual auth uses hashed passwords) ─────────
export const DEMO_ACCOUNTS = [
  { email: "admin@salonora.com", password: "Admin123!", role: "ADMIN", name: "Platform Yöneticisi" },
  { email: "salon@salonora.com", password: "Salon123!", role: "SALON_OWNER", name: "Elvan Kaya" },
  { email: "musteri@salonora.com", password: "Musteri123!", role: "CUSTOMER", name: "Ayşe Tatlı" },
];

// ─── Cities & Districts ───────────────────────────────────────────────────────
export const CITIES = [
  { name: "İstanbul", districts: ["Beşiktaş", "Kadıköy", "Nişantaşı", "Beyoğlu", "Şişli", "Üsküdar", "Bakırköy", "Fatih", "Sarıyer"] },
  { name: "Ankara", districts: ["Çankaya", "Keçiören", "Mamak", "Etimesgut", "Sincan", "Yenimahalle"] },
  { name: "İzmir", districts: ["Konak", "Karşıyaka", "Bornova", "Buca", "Bayraklı"] },
  { name: "Bursa", districts: ["Osmangazi", "Nilüfer", "Yıldırım", "Mudanya"] },
  { name: "Antalya", districts: ["Muratpaşa", "Kepez", "Konyaaltı", "Alanya"] },
  { name: "Tekirdağ", districts: ["Süleymanpaşa", "Çorlu", "Çerkezköy"] },
];

export const ALL_SERVICES_LIST = [
  "Saç Kesimi", "Fön", "Saç Boyama", "Ombre", "Röfle", "Balayage",
  "Keratin Bakım", "Saç Bakımı", "Gelin Başı", "Sakal Tıraşı", "Çocuk Tıraşı",
];

// ─── Helper: get salon with services, staff, hours ─────────────────────────────
export function getSalonWithDetails(slug: string) {
  const salon = MOCK_SALONS.find((s) => s.slug === slug);
  if (!salon) return null;

  const services = MOCK_SERVICES.filter((s) => s.salonId === salon.id);
  const categories = MOCK_SERVICE_CATEGORIES.filter((c) => c.salonId === salon.id).map((cat) => ({
    ...cat,
    services: services.filter((s) => s.categoryId === cat.id),
  }));
  const staff = MOCK_STAFF.filter((s) => s.salonId === salon.id);
  const hours = getSalonHours(salon.id);
  const reviews = MOCK_REVIEWS.filter((r) => r.salonId === salon.id);

  return { ...salon, serviceCategories: categories, services, staff, salonHours: hours, reviews };
}

export function getSalonsByFilter(params: {
  city?: string;
  district?: string;
  service?: string;
  verifiedOnly?: boolean;
  sort?: string;
}) {
  let salons = MOCK_SALONS.filter((s) => s.status === "ACTIVE");
  if (params.city) salons = salons.filter((s) => s.city === params.city);
  if (params.district) salons = salons.filter((s) => s.district === params.district);
  if (params.verifiedOnly) salons = salons.filter((s) => s.isVerified);
  if (params.service) {
    const salonIds = MOCK_SERVICES
      .filter((s) => s.name.toLowerCase().includes(params.service!.toLowerCase()))
      .map((s) => s.salonId);
    salons = salons.filter((s) => salonIds.includes(s.id));
  }
  if (params.sort === "rating") salons.sort((a, b) => b.avgRating - a.avgRating);
  else if (params.sort === "price_asc") {
    salons.sort((a, b) => {
      const minA = Math.min(...MOCK_SERVICES.filter((s) => s.salonId === a.id).map((s) => s.price));
      const minB = Math.min(...MOCK_SERVICES.filter((s) => s.salonId === b.id).map((s) => s.price));
      return minA - minB;
    });
  } else if (params.sort === "newest") salons.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  else salons.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  return salons;
}

export function getMinPrice(salonId: string): number {
  const prices = MOCK_SERVICES.filter((s) => s.salonId === salonId).map((s) => s.price);
  return prices.length ? Math.min(...prices) : 0;
}
