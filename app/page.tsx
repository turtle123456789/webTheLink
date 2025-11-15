import { ProjectData } from "@/types/project";
import { Metadata } from 'next'; // Import Metadata cho App Router
import projectData from "@/data/project.json";

// Ép kiểu dữ liệu và lấy dữ liệu dự án.
// Dữ liệu này được sử dụng cho cả metadata và component.
const project: ProjectData = projectData as ProjectData;
const DOMAIN = "https://your-project-domain.com"; // Thay thế bằng tên miền thực tế của bạn

// 1. --- NEXT.JS METADATA API (SEO CẤP CAO) ---
export const metadata: Metadata = {
  title: project.seo.title,
  description: project.seo.description,
  keywords: project.seo.keywords,
  
  // Tối ưu Open Graph (Dành cho mạng xã hội như Facebook, Zalo)
  openGraph: { 
    title: project.seo.title,
    description: project.seo.description,
    url: `${DOMAIN}/${project.slug}`,
    siteName: project.name,
    images: [
      {
        // Giả định bạn có file này trong thư mục /public
        url: `${DOMAIN}/images/the-link-city-banner.jpg`, 
        width: 1200,
        height: 630,
        alt: project.name,
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },

  // Tối ưu Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: project.seo.title,
    description: project.seo.description,
    // Giả định hình ảnh banner
    images: [`${DOMAIN}/images/the-link-city-banner.jpg`], 
  },
  
  // Canonical URL
  alternates: {
    canonical: `${DOMAIN}/${project.slug}`,
  },
};

// 2. --- SCHEMA MARKUP (JSON-LD) COMPONENT ---
// Giúp Google hiểu rõ ngữ cảnh dự án bất động sản
const SchemaMarkup = ({ project }: { project: ProjectData }) => {
    // Tọa độ mock cho Dầu Giây, Đồng Nai (vì dữ liệu JSON là null)
    const lat = project.coordinates.lat || 10.9602; 
    const lng = project.coordinates.lng || 107.1265;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        "name": project.name,
        "description": project.seo.description,
        "url": `${DOMAIN}/${project.slug}`,
        "image": `${DOMAIN}/images/the-link-city-banner.jpg`,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": project.district,
            "addressRegion": project.province,
            "streetAddress": project.location,
            "addressCountry": "VN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": lat,
            "longitude": lng,
        },
        "developer": {
            "@type": "Organization",
            "name": project.overview.developer,
        },
        "offers": { 
            "@type": "Offer",
            "priceCurrency": "VND",
            // Đây là dự án nền/đất nền, không có giá cố định, nên ghi rõ là liên hệ
            "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "priceType": "CallForPrice" 
            },
            "availability": "https://schema.org/InStock"
        },
        "area": {
            "@type": "QuantitativeValue",
            "value": 21,
            "unitText": "Hectare"
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
};

// --- COMPONENTS (Giữ nguyên cấu trúc) ---

const Header = ({ name, location, summary }: Pick<ProjectData, 'name' | 'location' | 'summary'>) => (
  <header className="bg-blue-800 text-white p-6 shadow-xl text-center">
    {/* H1 đã tối ưu */}
    <h1 className="text-4xl font-extrabold mb-2">{name}</h1>
    <p className="text-xl font-light mb-4">📍 {location}</p>
    {/* Đoạn tóm tắt được dùng làm phần mô tả quan trọng */}
    <p className="text-lg italic max-w-4xl mx-auto">{summary}</p>
  </header>
);

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <section className="py-8 border-b border-gray-200">
    {/* H2 đã tối ưu */}
    <h2 className="text-3xl font-bold text-blue-700 border-l-4 border-blue-500 pl-4 mb-6">{title}</h2>
    {children}
  </section>
);

const OverviewComponent = ({ overview }: Pick<ProjectData, 'overview'>) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-lg">
    <DetailCard title="Chủ đầu tư" value={overview.developer} />
    <DetailCard title="Phân phối độc quyền" value={overview.exclusiveDistributor} />
    <DetailCard title="Quy mô" value={overview.scale} />
    <DetailCard title="Pháp lý" value={overview.legal} />
    <DetailCard title="Sản phẩm" value={overview.products} />
    <DetailCard title="Thanh toán" value={overview.payment} />
  </div>
);

const DetailCard = ({ title, value }: { title: string, value: string }) => (
  <div className="bg-white p-4 rounded-lg shadow-md border border-gray-100">
    <p className="text-sm font-semibold text-gray-500 uppercase">{title}</p>
    <p className="text-xl font-medium text-gray-800 mt-1">{value}</p>
  </div>
);

const ListHighlight = ({ title, items }: { title: string, items: string[] }) => (
  <div className="mb-6">
    {/* H3 đã tối ưu */}
    <h3 className="text-xl font-semibold mb-3 text-blue-600">{title}</h3>
    <ul className="space-y-2 list-disc list-inside ml-4 text-gray-700">
      {items.map((item, index) => (
        <li key={index} className="text-base">{item}</li>
      ))}
    </ul>
  </div>
);

// --- Main Page Component ---

export default function HomePage() {
  // Không cần khai báo project: ProjectData = projectData as ProjectData; lần nữa nếu đã khai báo global.

  return (
    <>
      {/* Đã xóa thẻ <Head> cũ, vì đã dùng export const metadata */}

      <main className="min-h-screen bg-gray-50">
        <Header 
          name={project.name} 
          location={project.location} 
          summary={project.summary} 
        />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          
          {/* Tổng quan dự án */}
          <Section title="🌟 Tổng Quan Dự Án">
            <OverviewComponent overview={project.overview} />
          </Section>

          {/* Vị trí đắc địa */}
          <Section title="🗺️ Vị Trí Kim Cương">
            <p className="text-lg mb-4 text-gray-600">{project.locationHighlights.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ListHighlight title="Kết nối khu vực" items={project.locationHighlights.connections} />
                <ListHighlight title="Tuyến giao thông huyết mạch" items={project.locationHighlights.majorRoads} />
            </div>
            {/* Sử dụng một diagram để minh họa vị trí kết nối */}
            <div className='mt-8 text-center bg-gray-100 p-4 rounded-lg'>
                
            </div>
          </Section>

          {/* Tiện ích */}
          <Section title="💎 Tiện Ích Nội Ngoại Khu">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">Tiện ích Nội khu</h3>
            <p className="text-lg mb-6 text-gray-700 border-l-2 border-green-500 pl-3">{project.infrastructure.internal}</p>
            
            <h3 className="text-2xl font-semibold mb-4 text-blue-600 mt-8">Tiện ích Ngoại khu</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <ListHighlight title="Y tế & Sức khỏe" items={project.amenities.healthcare} />
                <ListHighlight title="Giáo dục" items={project.amenities.education} />
                <ListHighlight title="Thương mại" items={project.amenities.commerce} />
                <ListHighlight title="Giải trí & Du lịch" items={project.amenities.entertainment} />
            </div>
          </Section>

          {/* Quy hoạch */}
          <Section title="📐 Quy Hoạch và Pháp Lý">
            <p className="text-lg mb-4 text-gray-600">{project.planning.description}</p>
            <div className="bg-blue-50 p-6 rounded-lg shadow-inner">
                <h3 className="text-xl font-bold text-blue-800 mb-3">Thông tin Quy hoạch tổng thể</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <p><strong>Quy mô (trong tổng thể):</strong> {project.masterplan.area}</p>
                    <p><strong>Sản phẩm:</strong> {project.masterplan.units}</p>
                    <p><strong>Hệ thống đường:</strong> {project.masterplan.roadSystem}</p>
                    <p><strong>Mật độ xây dựng:</strong> {project.masterplan.constructionDensity}</p>
                </div>
            </div>
            
            <ListHighlight title="Lợi thế của dự án" items={project.planning.advantages} />
          </Section>

          {/* Tiến độ */}
          <Section title="⏳ Tiến Độ">
            <p className="text-lg text-gray-700">
                Tiến độ hiện tại: <span className="font-semibold text-orange-600">{project.status.progress}</span>
            </p>
          </Section>

          {/* 3. THÊM SCHEMA MARKUP VÀO CUỐI TRANG */}
          <SchemaMarkup project={project} />

        </div>
        
        <footer className="bg-gray-800 text-white p-4 text-center">
            <p>&copy; {new Date().getFullYear()} {project.name}. All rights reserved.</p>
        </footer>
      </main>
    </>
  );
}
