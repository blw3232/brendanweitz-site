
import Image from "next/image";

export default function Home() {
  return (
    <main className="page">
      <div className="container">
        <div className="header">
          <div className="heroImage">
            <Image
              src="/headshot.jpg"
              alt="Brendan Weitz"
              width={180}
              height={180}
              priority
            />
          </div>

          <div className="headerText">
            <h1>Brendan Weitz</h1>

            <p className="links">
              (
              <a
                href="https://www.linkedin.com/in/brendanlweitz"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              ,{" "}
              <a
                href="https://x.com/bweitz1"
                target="_blank"
                rel="noopener noreferrer"
              >
                X
              </a>
              ,{" "}
              <a href="mailto:bweitz1@gmail.com">Email</a>
              )
            </p>

            <p>
              I’m a founder, operator, and investor interested in the
              intersection of technology, commerce, and consumer behavior.
            </p>

            <p>
              Today, I lead worldwide partnerships for Amazon, working
              with the world’s largest social platforms to shape the
              future of commerce.
            </p>

            <p>
              Previously, I co-founded Journey (YC W21), helped scale
              Quora and AdRoll into new markets, and slung Facebook ads
              before there was a News Feed (or mobile!).
            </p>

            <p>
              I enjoy building businesses, backing ambitious founders,
              and figuring out what’s next.
            </p>
          </div>
        </div>

        <hr />

        <section>
          <h3>What I’ve been working on</h3>

          <p>
            A few partnerships and products I’ve helped bring to life in 2026.
          </p>

          <ul>
            <li>
              <strong>Amazon × Instagram</strong> — Bringing native
              affiliate shopping to Instagram Reels and posts.
              {" "}
              <a
                href="https://www.wired.com/story/instagram-is-bringing-amazon-affiliate-links-directly-to-reels-and-posts/"
                target="_blank"
                rel="noopener noreferrer"
              >
                WIRED
              </a>
            </li>

            <li>
              <strong>Amazon × YouTube</strong> — Bringing Amazon
              into YouTube’s Shopping Affiliate Program.
              {" "}
              <a
                href="https://blog.youtube/news-and-events/youtube-shopping-amazon-creator-affiliates/"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
              {" · "}
              <a
                href="https://techcrunch.com/2026/08/27/youtube-now-lets-creators-tag-amazon-products-and-earn-commissions-from-purchases/"
                target="_blank"
                rel="noopener noreferrer"
              >
                TechCrunch
              </a>
            </li>

            <li>
              <strong>Amazon × Pinterest</strong> — Enabling creators
              to monetize product recommendations through native
              affiliate integrations.
              {" "}
              <a
                href="https://newsroom.pinterest.com/en-GB/news/amazon-storefront-linking/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pinterest Newsroom
              </a>
            </li>

            <li>
              <strong>Amazon × Meta</strong> — Expanding creator
              commerce through Facebook and Instagram affiliate
              partnerships.
              {" "}
              <a
                href="https://af-za.facebook.com/business/news/ai-and-creators-product-discovery"
                target="_blank"
                rel="noopener noreferrer"
              >
                Meta Newsroom
              </a>
            </li>
          </ul>
        </section>

        <p className="footer">
          © {new Date().getFullYear()} Brendan Weitz
        </p>
      </div>
    </main>
  );
}
