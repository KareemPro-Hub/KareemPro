import BlogDesignGallery from "./BlogDesignGallery";

export const metadata = {
  title: "معاينة 5 نماذج تصميم لصفحة المدونة الربحية — Kareem Pro",
  robots: { index: false, follow: false },
};

export default async function BlogDesignPreviewPage({ searchParams }) {
  const params = await searchParams;
  const parsed = Number(params?.v);
  const initialVariant =
    Number.isInteger(parsed) && parsed >= 1 && parsed <= 5 ? parsed : 1;

  return <BlogDesignGallery initialVariant={initialVariant} />;
}
