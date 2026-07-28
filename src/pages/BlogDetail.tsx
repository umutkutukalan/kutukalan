import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useRelativeTime } from "../hooks/useRelativeTime";
import type { Blog } from "../services/blog/blogServices";
import { useAudioPlayer } from "../context/AudioPlayerContext";
import { BiCodeCurly } from "react-icons/bi";
import { FaPersonWalkingLuggage } from "react-icons/fa6";
import { BsFileMusicFill, BsPersonVcardFill, BsRobot } from "react-icons/bs";
import { FaBookOpen } from "react-icons/fa";
import { SEO } from "../components/common/SEO";
import { useGetBlogs } from "../hooks/blog/useGetBlogs";
import { generateSlug } from "../utils/GenerateSlug";
import LoadingScreen from "../components/LoadingScreen";

const BlogDetail = () => {
  const location = useLocation();
  const { blogSlug } = useParams<{ blogSlug: string }>();
  const { currentTrack } = useAudioPlayer();
  const { formatRelativeTime } = useRelativeTime();

  // Eğer state varsa doğrudan kullan
  const stateBlog: Blog | undefined = location.state?.blog;
  // Eğer state yoksa (Sayfa yenilendi / Google Bot geldi) tüm blogları çekip slug'a göre bul
  const { blogs, isLoading } = useGetBlogs();
  const [blog, setBlog] = useState<Blog | undefined>(stateBlog);

  useEffect(() => {
    // Sayfa yüklendiğinde başa kaydır
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    // State'ten veri gelmediyse ve blog listesi yüklendiyse, slug ile bul
    if (!stateBlog && blogs && blogs.length > 0 && blogSlug) {
      const foundBlog = blogs.find((b) => generateSlug(b.title) === blogSlug);
      setBlog(foundBlog);
    }
  }, [stateBlog, blogs, blogSlug]);

  // Veri henüz gelmediyse veya doğrudan URL ile girildiyse güvenli çıkış yapalım
  if (!stateBlog && isLoading) {
    return (
      <>
        <SEO title="Blog Yükleniyor..." />
        <LoadingScreen key={location.pathname} />
      </>
    );
  }

  if (!blog) {
    return (
      <div className="w-full pt-20 text-center text-gray-300">
        <SEO title="Yazı Bulunamadı" noIndex={true} />
        <h2 className="text-xl font-semibold">
          Yazı içeriği bulunamadı veya kaldırılmış olabilir.
        </h2>
      </div>
    );
  }

  // SEO açıklaması için ilk paragrafı bulalım (yoksa varsayılan metin)
  const firstParagraph = blog.contentItems?.find(
    (item) => item.type === "paragraph",
  )?.content;

  // Open Graph resmi için ilk resmi bulalım (yoksa yazar profil resmi)
  const firstImage = blog.contentItems?.find(
    (item) => item.type === "image",
  )?.content;

  return (
    <div
      className={`w-full pt-[clamp(3.75rem,4vw,3.75rem)] lg:pt-[clamp(2.5rem,4vw,2.5rem)] 2xl:pt-[clamp(5rem,4vw,5rem)] xl:pb-[clamp(2.5rem,4vw,2.5rem)] flex items-center justify-center ${
        currentTrack ? "pb-20" : "pb-5"
      }`}
    >
      <SEO
        title={blog.title}
        description={firstParagraph?.slice(0, 160) || blog.title}
        canonical={`/blogs/${blogSlug}`}
        ogImage={firstImage || blog.user?.profileImg}
        ogType="article"
      />

      <div className="w-[clamp(300px,80vw,800px)] 3xl:w-[clamp(50rem,60vw,70rem)] flex flex-col gap-5">
        <div className="w-full border-b border-gray-300 flex flex-col pb-5 gap-5">
          <div className="flex items-start gap-1">
            <h1 className="font-bold text-[clamp(1.5rem,4vw,2rem)] 3xl:text-[clamp(2rem,4vw,2.5rem)] 4xl:text-[clamp(2.5rem,4vw,3rem)]">
              {blog.title}
            </h1>
          </div>
          <div className="w-full flex items-center justify-between text-sm">
            <div className="w-full flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 3xl:w-10 3xl:h-10 4xl:w-12 4xl:h-12 rounded-full overflow-hidden">
                  <img
                    src={blog.user.profileImg}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs 3xl:text-2xl 4xl:text-2xl text-gray-300">
                  {blog.user.username}
                </p>
              </div>
              <span className="text-xs 3xl:text-2xl 4xl:text-2xl">·</span>
              <span className="text-xs 3xl:text-2xl 4xl:text-2xl text-gray-300">
                {formatRelativeTime(blog.createdAt)}
              </span>
            </div>
            <ul className="flex items-center gap-2">
              {blog.tags.map((tag) => (
                <li title={tag} key={tag} className="flex items-center">
                  {tag === "Yazılım" && (
                    <BiCodeCurly className="text-[clamp(0.75rem,1.2vw,0.75rem)] 3xl:text-[clamp(1rem,1.3vw,1.125rem)] 4xl:text-[1.5rem]" />
                  )}
                  {tag === "Yapay Zeka" && (
                    <BsRobot className="text-[clamp(0.75rem,1.2vw,0.75rem)] 3xl:text-[clamp(1rem,1.3vw,1.125rem)] 4xl:text-[1.5rem]" />
                  )}
                  {tag === "Sosyal" && (
                    <FaPersonWalkingLuggage className="text-[clamp(0.75rem,1.2vw,0.75rem)] 3xl:text-[clamp(1rem,1.3vw,1.125rem)] 4xl:text-[1.5rem]" />
                  )}
                  {tag === "Müzik" && (
                    <BsFileMusicFill className="text-[clamp(0.75rem,1.2vw,0.75rem)] 3xl:text-[clamp(1rem,1.3vw,1.125rem)] 4xl:text-[1.5rem]" />
                  )}
                  {tag === "Kişisel" && (
                    <BsPersonVcardFill className="text-[clamp(0.75rem,1.2vw,0.75rem)] 3xl:text-[clamp(1rem,1.3vw,1.125rem)] 4xl:text-[1.5rem]" />
                  )}
                  {tag === "Okuma/Paylaşım" && (
                    <FaBookOpen className="text-[clamp(0.75rem,1.2vw,0.75rem)] 3xl:text-[clamp(1rem,1.3vw,1.125rem)] 4xl:text-[1.5rem]" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="flex flex-col gap-5 3xl:gap-7 4xl:gap-10">
          {blog.contentItems.map((item, index) => (
            <li
              key={index}
              className={`w-full ${
                item.size === "large"
                  ? "h-full"
                  : item.size === "medium"
                    ? "h-[clamp(400px,40vw,500px)]"
                    : item.size === "small"
                      ? "h-[clamp(200px,15vw,300px)]"
                      : ""
              } flex relative focus:outline-none focus-visible:outline-none focus:ring-0 focus:border-none`}
            >
              {item?.type === "image" && (
                <img
                  src={item?.content}
                  alt=""
                  className={`w-full h-full rounded-lg pointer-events-none focus:outline-none ${
                    item.size === "large"
                      ? "object-contain"
                      : item.size === "medium"
                        ? "object-cover"
                        : "object-contain"
                  } `}
                />
              )}
              {item?.type === "paragraph" && (
                <p className="text-[clamp(1rem,1.2vw,0.7rem)] 3xl:text-[clamp(1rem,1.3vw,1.5rem)] 4xl:text-[2rem] leading-7 3xl:leading-[2.5rem] 4xl:leading-[3.25rem] whitespace-pre-line text-gray-300">
                  {item?.content}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BlogDetail;
