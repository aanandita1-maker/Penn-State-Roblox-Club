import { useEffect, useState } from "react";
import { FaInstagram, FaDiscord } from "react-icons/fa6";

type TabId = "home" | "about" | "contact us";

const tabs: { id: TabId; label: string }[] = [
  { id: "home", label: "home" },
  { id: "about", label: "about us" },
  { id: "contact us", label: "contact us" },
];


function WindowBar({ title, pale = false }: { title: string; pale?: boolean }) {
  return (
    <div
      className={`flex h-9 items-center justify-between border-b-2 border-[#17234b] px-3 ${pale ? "bg-[#dce6ff]" : "chrome-bar text-white"}`}
    >
      <span className="font-pixel text-lg leading-none">{title}</span>
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="window-control">_</span>
        <span className="window-control">□</span>
        <span className="window-control">×</span>
      </div>
    </div>
  );
}

function Star({ className = "" }: { className?: string }) {
  return <span className={`sparkle ${className}`} aria-hidden="true" />;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [joinOpen, setJoinOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);
  const SHEET_URL = "https://script.google.com/macros/s/AKfycbyNpVfQVk-TVmFRUZI2-XTsO0hT-Z92kFesHNpxlMJxje5iTi71dYijjL7z1-sHLGTxDQ/exec";


  useEffect(() => {
    document.body.style.overflow = joinOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [joinOpen]);

  const openJoin = () => {
    setSubmitted(false);
    setJoinOpen(true);
  };

  return (
    <main className="site-shell min-h-screen px-3 py-4 text-[#17234b] sm:px-6 sm:py-8 lg:px-10">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <Star className="left-[4%] top-[18%] h-12 w-12 text-white/70" />
        <Star className="right-[7%] top-[11%] h-20 w-20 text-[#ffe4f3]/80" />
        <Star className="bottom-[8%] left-[9%] h-16 w-16 text-[#d8e5ff]/80" />
        <div className="absolute bottom-[8%] right-[5%] font-pixel text-4xl text-white/50">
          + + +
        </div>
      </div>

      <div className="relative mx-auto max-w-[1180px]">
        <header className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1 text-white">
          <button
            className="text-left drop-shadow-[3px_3px_0_#445995]"
            onClick={() => setActiveTab("home")}
          >
            <span className="block font-pixel text-lg tracking-wider text-[#fff4a8]">
              welcome to
            </span>
            <span className="font-bubble text-[clamp(2.1rem,6vw,4.6rem)] leading-[0.8] tracking-[-0.05em]">
              penn state roblox club
            </span>
          </button>
        </header>

        <div className="browser-shadow overflow-hidden border-2 border-[#17234b] bg-[#f9f5e9]">
          <WindowBar title="penn_state_roblox_club.exe" />

          <div className="flex items-center gap-2 border-b-2 border-[#17234b] bg-[#dce6ff] px-2 py-2">
            <button
              className="browser-button"
              onClick={() => setActiveTab("home")}
              aria-label="Go home"
            >
              ←
            </button>
            <span className="browser-button opacity-50" aria-hidden="true">
              →
            </span>
            <div className="flex min-w-0 flex-1 items-center border-2 border-[#8994b4] bg-white px-2 py-1 shadow-[inset_2px_2px_0_#bbc3d8]">
              <span className="mr-2 text-xs">www.</span>
              <span className="truncate font-pixel text-lg">
                pennstateroblox.club/{activeTab}.html
              </span>
            </div>
            <span className="hidden font-pixel text-lg sm:block">go!</span>
          </div>

          <div className="flex">
            <nav className="flex w-48 shrink-0 flex-col gap-1 overflow-y-auto border-r-2 border-[#17234b] bg-[#b8c9f3] p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`site-tab w-full text-left ${activeTab === tab.id ? "site-tab-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
              <button
                className="site-tab w-full cursor-default border-dashed text-left opacity-60"
                disabled
              >
                more soon...
              </button>
            </nav>

            <div className="min-w-0 flex-1">
              {activeTab === "home" && (
                <div className="paper-grid p-3 sm:p-5 lg:p-7">
                  <div className="grid gap-5 lg:grid-cols-[1.45fr_.7fr]">
                    <section className="relative overflow-hidden border-2 border-[#17234b] bg-[#fffdf7] shadow-[5px_5px_0_#17234b]">
                      <WindowBar title="a new club has appeared!" pale />
                      <div className="relative px-5 py-10 sm:px-9 sm:py-14">
                        <div className="absolute right-6 top-5 rotate-6 border-2 border-[#17234b] bg-[#fff4a8] px-3 py-1 font-pixel text-xl shadow-[3px_3px_0_#17234b]">
                          est. 2026
                        </div>
                        <p className="mb-4 font-pixel text-2xl text-[#5d49a8]">hey penn state...</p>
                        <h1 className="max-w-[720px] font-bubble text-[clamp(3.3rem,8vw,7.2rem)] leading-[0.79] tracking-[-0.06em] text-[#243f8f]">
                          let’s play
                          <br />
                          roblox <span className="text-[#ef6da7]">together.</span>
                        </h1>
                        <p className="mt-7 max-w-[650px] text-lg font-semibold leading-relaxed text-[#29335b] sm:text-xl">
                          a very new, very casual club for playing games, making stuff in studio, and
                          meeting people who also have an unreasonable number of hours on roblox.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-4">
    
                          <button
                            className="font-pixel text-xl underline decoration-wavy underline-offset-4"
                            onClick={() => setActiveTab("about")}
                          >
                            wait, what is this?
                          </button>
                        </div>
                      </div>
                      
                    </section>

                    <aside className="space-y-5">
                      <div className="border-2 border-[#17234b] bg-[#f7cfe3] shadow-[5px_5px_0_#17234b]">
                        <WindowBar title="currently..." />
                        <div className="p-5 text-center">
                          <div className="mx-auto mb-4 grid h-32 w-32 rotate-[-2deg] place-items-center border-2 border-[#17234b] bg-[#8eb0ff] shadow-[4px_4px_0_#fff]">
                            <div className="pixel-head">
                              <i />
                              <i />
                              <b />
                            </div>
                          </div>
                          <p className="font-pixel text-2xl">starting from scratch</p>
                          <p className="mt-2 text-sm font-semibold leading-relaxed">
                            we’re looking for our first members, event ideas, and people who want to
                            bring this club to life.
                          </p>
                        </div>
                      </div>

                      <div className="rotate-[1deg] border-2 border-[#17234b] bg-[#fff4a8] p-5 shadow-[5px_5px_0_#17234b]">
                        <p className="font-pixel text-2xl">sign up for our newsletter:</p>

                        {newsletterDone ? (
                          <p className="mt-3 font-semibold">you’re in! check your inbox for updates ✦</p>
                        ) : (
                          <form
  className="mt-3 space-y-3"
  onSubmit={async (event) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    await fetch(SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams({ email, source: "newsletter" }),
    });
    setNewsletterDone(true);
  }}
>
                            <p className="text-sm font-semibold">
                              event dates and details delivered straight to your inbox.
                            </p>
                            <input
                              required
                              type="email"
                              name="email"
                              className="y2k-input"
                              placeholder="you@psu.edu"
                              aria-label="Email address"
                            />
                            <button type="submit" className="y2k-button w-full">
                              subscribe
                            </button>
                          </form>
                        )}
                      </div>
                    </aside>
                  </div>

                  
                </div>
              )}

              {activeTab === "about" && (
                <div className="paper-grid p-3 sm:p-6 lg:p-8">
                  <section className="mx-auto max-w-4xl border-2 border-[#17234b] bg-[#fffdf7] shadow-[7px_7px_0_#17234b]">
                    <WindowBar title="about_this_club.txt" pale />
                    <div className="p-6 sm:p-10">
                      <h1 className="mt-3 font-bubble text-[clamp(3rem,7vw,6rem)] leading-[0.85] text-[#243f8f]">
                        we’re making the club we’d want to join.
                      </h1>
                      <div className="mt-8 grid gap-8 text-lg font-semibold leading-relaxed md:grid-cols-2">
                        <p>
                          Penn State Roblox Club is a student-led space to play, create, and meet other
                          people on campus.
                        </p>
                        <p>
                          Since we’re new, the format is flexible. Members will help decide what we
                          play, what we build, and what kinds of events actually sound fun.
                        </p>
                      </div>
                      <div className="mt-10 border-2 border-dashed border-[#17234b] bg-[#dce6ff] p-5">
                        <p className="font-pixel text-2xl">important tiny print:</p>
                        <p className="mt-2 font-semibold">
                          This is a student-run organization at Penn State. Roblox is a trademark of
                          Roblox Corporation. The club is not affiliated with, sponsored by, or endorsed
                          by Roblox Corporation.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              )}

             {activeTab === "contact us" && (
  <div className="paper-grid p-3 sm:p-6 lg:p-8">
    <div className="grid gap-5 md:grid-cols-2">
      {[
        {
          number: "01",
          title: "instagram",
          copy: "follow us on instagram!",
          url: "https://www.instagram.com/psu_roblox/",
          Icon: FaInstagram,
          color: "text-[#ef6da7]",
        },
        {
          number: "02",
          title: "discord",
          copy: "join our discord server!",
          url: "https://discord.com/invite/jUVy7eK4R?fbclid=PAb21jcAV5dD1leHRuA2FlbQIxMQBwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp72gQf24hC8kyRITU8iCu0S_pBV-2ufrdvmfoU2DgmB_D51QzcdjajxjxPPI_aem_pq57Re1OQkmC2huS5Yhs0Q",
          Icon: FaDiscord,
          color: "text-[#5865f2]",
        },
      ].map(({ number, title, copy, url, Icon, color }) => (
        <a
          key={number}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="sticker-card flex items-center justify-between gap-4 border-2 border-[#17234b] bg-white p-5 shadow-[4px_4px_0_#7895db] transition-transform hover:-translate-y-1"
        >
          <div>
            <span className="font-pixel text-lg text-[#ef6da7]">file_{number}.txt</span>
            <h2 className="mt-3 font-bubble text-4xl lowercase text-[#243f8f]">{title}</h2>
            <p className="mt-2 font-semibold leading-relaxed text-[#3b456b]">{copy}</p>
          </div>
          <Icon className="h-20 w-20 shrink-0" aria-hidden="true" />
        </a>
      ))}
    </div>
  </div>
)}
            </div>
          </div>

          <footer className="flex flex-col justify-between gap-2 border-t-2 border-[#17234b] bg-[#dce6ff] px-4 py-3 font-pixel text-lg sm:flex-row">
            <span>penn state roblox club © 2026</span>
          </footer>
        </div>

        <p className="mt-4 text-center font-pixel text-lg text-white/80">
          thanks for stopping by
        </p>
      </div>

      
    </main>
  );
}
