import Footer from "../components/footer/Footer";
import HomeBorder from "../components/home/HomeBorder";
import HomeTables from "../components/home/HomeTables";
import HomeVideos from "../components/home/HomeVideos";
import LoadingScreen from "../components/LoadingScreen";
import { useAboutContext } from "../hooks/useAboutContext";
import { SEO } from "../components/common/SEO";
import FirstPage from "../components/home/FirstPage";

const Home = () => {
  const { isLoading } = useAboutContext();

  if (isLoading) {
    return <LoadingScreen key={location.pathname} />;
  }

  return (
    <>
      <SEO />
      <main className="flex w-full flex-col gap-3 xl:pb-5">
        <FirstPage />
        <HomeTables />
        <HomeVideos />
        <HomeBorder />
        <Footer />
      </main>
    </>
  );
};

export default Home;
