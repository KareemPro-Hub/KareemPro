import WorksShowcaseGallery from "./WorksShowcaseGallery";

export const metadata = {
  title: "معاينة 5 نماذج لعرض المدونات — Kareem Pro",
  robots: { index: false, follow: false },
};

export default async function BlogWorksPreviewPage({ searchParams }) {
  const params = await searchParams;
  const parsed = Number(params?.v);
  const initialVariant =
    Number.isInteger(parsed) && parsed >= 1 && parsed <= 5 ? parsed : 1;

  return <WorksShowcaseGallery initialVariant={initialVariant} />;
}
