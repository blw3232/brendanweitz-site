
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
            A few partnerships and products I’ve helped bring to life.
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

            <li>
              <strong>Amazon × Adobe</strong> — Bringing creator
              commerce into Adobe Express through a native integration
              that simplifies content creation and monetization.
              {" "}
              <a
                href="https://www.instagram.com/p/DgLPRk1FUiO/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Announcement
              </a>
            </li>
          </ul>
        </section>

        <hr />

        <section>
          <h3>Investing</h3>

          <p>
            My current investment interests lie in companies advancing
            U.S. national interests across defense, aviation, education,
            aerospace, and manufacturing.
          </p>

          <p>
            I’m particularly interested in backing ambitious founders
            building businesses that strengthen America’s industrial
            and technological capabilities.
          </p>
        </section>

        <hr />

        <section>
          <h3>Conversations</h3>

          <p>
            A few conversations on entrepreneurship, technology,
            and the future of commerce.
          </p>

          <ul>
            <li>
              <strong>HubSpot Media — Off the Record</strong> — A
              conversation with Brett Dashevsky at Cannes Lions 2025
              on the creator economy and scaling creator commerce
              at Amazon.
              {" "}
              <a
                href="https://www.linkedin.com/posts/brettdash_offtherecord-hubspotmediapartner-activity-7345854916705349633-0-t0"
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch
              </a>
            </li>

            <li>
              <strong>Across the Funnel</strong> — From product
              validation to go-to-market strategy at Journey.
              {" "}
              <a
                href="https://hyperengage.io/podcast/ep53-from-product-validation-to-gtm-motion-at-journey-io-a-medium-for-storytelling-ft-brendan-weitz-co-founder-journey"
                target="_blank"
                rel="noopener noreferrer"
              >
                Listen
              </a>
            </li>

            <li>
              <strong>B2B SaaS Podcast</strong> — Scaling Journey
              through product-led growth.
              {" "}
              <a
                href="https://music.amazon.de/podcasts/cec88c22-6162-4e87-ae0d-1996b2c79aa9/episodes/9e3b5e93-4d73-4182-8641-35a9d6205133/b2b-saas-podcast-how-we-scaled-our-saas-past-200-customers-with-product-led-growth"
                target="_blank"
                rel="noopener noreferrer"
              >
                Listen
              </a>
            </li>

            <li>
              <strong>Customer Led Growth</strong> — Navigating
              product marketing and stakeholder engagement.
              {" "}
              <a
                href="https://podcasts.apple.com/us/podcast/customer-led-growth/id1688048355"
                target="_blank"
                rel="noopener noreferrer"
              >
                Listen
              </a>
            </li>

            <li>
              <strong>The Revenue Architect</strong> — How to sell
              to decision makers when you can’t get in the room.
              {" "}
              <a
                href="https://www.therevenuearchitect.com/p/how-to-sell-to-decision-makers-when"
                target="_blank"
                rel="noopener noreferrer"
              >
                Listen
              </a>
            </li>

            <li>
              <strong>Sacra</strong> — Building the Webflow for sales.
              {" "}
              <a
                href="https://sacra.com/research/brendan-weitz-journey-slides-sales/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read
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
