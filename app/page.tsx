import AboutDetail from "@/components/AboutDetail";
import DiaryStage from "@/components/DiaryStage";

/** Home: the diary opens on arrival; the detailed About sits just below it. */
export default function Home() {
  return (
    <>
      <DiaryStage />
      <AboutDetail />
    </>
  );
}
