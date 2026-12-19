import Footer from "../components/footer/Footer";
import HomeBorder from "../components/home/HomeBorder";
import HomeTables from "../components/home/HomeTables";
import HomeVideos from "../components/home/HomeVideos";
import LoadingScreen from "../components/LoadingScreen";
import { useAboutContext } from "../hooks/useAboutContext";
import { SEO } from "../components/common/SEO";
import FirstPage from "../components/home/FirstPage";
import { sahne, siluet } from "../utils";

const Home = () => {
  const { isLoading } = useAboutContext();

  if (isLoading) {
    return <LoadingScreen key={location.pathname} />;
  }

  return (
    <>
      <SEO />
      <main className="flex w-full flex-col xl:pb-5">
        <FirstPage />
        <div className="relative w-full h-[calc(100vh)] [overflow-x:clip] bg-white px-6">
          <div className="absolute -right-40 top-1/2 -translate-y-1/2">
            <img src={siluet} alt="" className="w-200" />
          </div>

          <div className="w-full h-full flex items-center">
            <div className="w-1/2 h-full flex flex-col gap-15 text-black">
              <h4 className="text-5xl">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              </h4>
              <div className="w-full h-50 flex items-center gap-5">
                <div className="w-1/3 h-full shadow-box rounded-xl overflow-hidden">
                  <img
                    src={sahne}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-1/3 h-full shadow-box rounded-xl overflow-hidden">
                  <img
                    src={sahne}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-1/3 h-full shadow-box rounded-xl overflow-hidden">
                  <img
                    src={sahne}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <HomeTables />
        <HomeVideos />
        <HomeBorder />
        <Footer />
      </main>
    </>
  );
};

export default Home;
