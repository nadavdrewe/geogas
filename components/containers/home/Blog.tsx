"use client";

import { CalendarCheck, Video } from "lucide-react";
import { useInView } from "react-intersection-observer";
import Link from "@/components/site/SiteLink";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

const mediaPath = (fileName: string) => {
  if (fileName.startsWith("http://") || fileName.startsWith("https://")) {
    return fileName;
  }

  if (fileName.startsWith("/")) {
    return fileName;
  }

  return `/video/${encodeURIComponent(fileName)}`;
};

const Blog = () => {
  const { content } = useSiteContent();
  const blogContent = content.home.blog;
  const videos = blogContent.videos;
  // Video preload="none" still fetches every poster immediately.
  const { ref, inView } = useInView({
    rootMargin: "500px",
    triggerOnce: true,
    fallbackInView: true,
  });

  return (
    <div className="blog__two section-padding" id="home-gallery" ref={ref}>
      <div className="container">
        <div className="row mb-30">
          <div className="col-xl-12">
            <div className="blog__two-intro">
              <h2>{blogContent.title}</h2>
              <p>{blogContent.description}</p>
            </div>
          </div>
        </div>
        <div className="row">
          {videos.map((video, index) => (
            <div
              key={video.file}
              className="col-xl-4 col-md-6 "
              data-aos-duration="800"
              data-aos="fade-up"
              data-aos-delay={300 + index * 100}
            >
              <div className="blog__two-item blog__two-item--video topy-tilt">
                <div className="blog__two-item-image">
                  <video
                    controls
                    aria-label={video.title}
                    preload="none"
                    playsInline
                    poster={inView && video.poster ? mediaPath(video.poster) : undefined}
                  >
                    <source src={mediaPath(video.file)} type="video/mp4" />
                    Your browser does not support HTML5 video.
                  </video>
                </div>
                <div className="blog__two-item-content">
                  <h3>{video.title}</h3>
                  <p>{video.summary}</p>
                  <div className="meta">
                    <ul>
                      <li>
                        <a
                          href={mediaPath(video.file)}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${blogContent.watchLabel}: ${video.title}`}
                        >
                          <Video size={16} aria-hidden />
                          {blogContent.watchLabel}
                        </a>
                      </li>
                      <li>
                        <Link href="/contact">
                          <CalendarCheck size={16} aria-hidden />
                          {blogContent.bookingLabel}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
