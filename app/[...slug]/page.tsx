import Link from "next/link";
import { notFound } from "next/navigation";
import ArtTriptych from "../../components/ArtTriptych";
import Inquiry from "../../components/Inquiry";
import LiveHoldingsAssets from "../../components/LiveHoldingsAssets";
import SiteImage from "../../components/SiteImage";
import Universe from "../../components/Universe";

const pageSlugs = [
  "community",
  "experiences",
  "hall-of-ronke",
  "holdings",
  "investors",
  "notices",
  "roadmap",
  "ronkverse",
] as const;

type PageSlug = (typeof pageSlugs)[number];

const pageDetails: Record<
  PageSlug,
  { eyebrow: string; title: string; titleAccent: string; titleAccentLine2?: string; description: string; image: string }
> = {
  community: {
    eyebrow: "THE RONKVERSE IS BETTER TOGETHER",
    title: "THE UNIVERSE NEEDS",
    titleAccent: "ITS EXPLORERS.",
    description: "One vision. Many possibilities. An evolving universe.",
    image: "/images/grow.png",
  },
  experiences: {
    eyebrow: "FIND YOUR NEXT DISCOVERY",
    title: "THE RONKEVERSE",
    titleAccent: "IS EXPANDING.",
    description: "One vision. Many possibilities. An evolving universe.",
    image: "/images/playpic.jpeg",
  },
  "hall-of-ronke": {
    eyebrow: "THE OFFICIAL LIVING ARCHIVE OF THE RONKEVERSE",
    title: "THE HALL",
    titleAccent: "OF RONKE.",
    description: "Achievements unlocked. History preserved. Entertainment shared.",
    image: "/images/curated/ronkverse-alliance.png",
  },
  holdings: {
    eyebrow: "TRANSPARENCY IN MOTION",
    title: "SEE WHAT'S",
    titleAccent: "ON-CHAIN.",
    description: "Public information. Verifiable transactions. Greater visibility.",
    image: "/images/curated/art-10.png",
  },
  investors: {
    eyebrow: "PARTNERSHIPS / INVESTOR RELATIONS",
    title: "LET'S BUILD",
    titleAccent: "WHAT COMES NEXT.",
    description: "Shared ambition. Thoughtful collaboration. A bigger future for the Ronkeverse.",
    image: "/images/New/file_00000000cec481fd9129628ca414223b.png",
  },
  notices: {
    eyebrow: "TRANSPARENCY & DISCLOSURES",
    title: "CLARITY BUILDS",
    titleAccent: "TRUST.",
    description: "Official corrections, disclosures, and the information our community deserves.",
    image: "/notices.jpeg",
  },
  roadmap: {
    eyebrow: "THE SACRED ECOSYSTEM ROADMAP",
    title: "A LIVING,",
    titleAccent: "ADAPTIVE UNIVERSE.",
    description: "BUILD - DEVELOP - LAUNCH - EXPAND",
    image: "/images/exp3.png",
  },
  ronkverse: {
    eyebrow: "BEYOND THE MOON",
    title: "REALITY ENDS.",
    titleAccent: "RONKEVERSE",
    titleAccentLine2: "BEGINS.",
    description: "One vision. Many possibilities. An evolving universe.",
    image: "/images/xplore.jpeg",
  },
};

function isPageSlug(slug: string): slug is PageSlug {
  return pageSlugs.some((pageSlug) => pageSlug === slug);
}

export function generateStaticParams() {
  return [
    ...pageSlugs.map((slug) => ({ slug: [slug] })),
    { slug: ["explore", "ronkverse"] },
    { slug: ["explore", "experiences"] },
    { slug: ["explore", "hall-of-ronke"] },
    { slug: ["explore", "roadmap"] },
    { slug: ["transparency", "investors"] },
    { slug: ["transparency", "holdings"] },
    { slug: ["transparency", "notices"] },
  ];
}

export const dynamicParams = false;

function PageHero({ slug }: { slug: PageSlug }) {
  const page = pageDetails[slug];
  return (
    <section className={`page-hero page-hero-${slug}`}>
      <p className="eyebrow"><i className="status-dot" /> {page.eyebrow}</p>
      <h1>
        {page.title}<br />
        <span>
          {page.titleAccent}
          {page.titleAccentLine2 ? <><br />{page.titleAccentLine2}</> : null}
        </span>
      </h1>
      <p>{page.description}</p>
      <span className="page-index">RONKEMOON / {slug.toUpperCase()}</span>
      {slug === "hall-of-ronke" ? (
        <div className="hall-hero-actions">
          <Link className="button primary" href="#living-record">EXPLORE THE ARCHIVES <span aria-hidden="true">&rarr;</span></Link>
          <Link className="text-link" href="#meme-depot">VISIT THE MEME DEPOT <span aria-hidden="true">&darr;</span></Link>
        </div>
      ) : null}
      <div className="page-hero-art">
        <SiteImage src={page.image} alt={`${page.eyebrow} visual artwork`} loading="eager" />
        {slug !== "notices" ? <span>RONKVERSE / {slug.toUpperCase()}</span> : null}
      </div>
    </section>
  );
}

function RonkverseContent() {
  const values = ["Innovation", "Entertainment", "Community", "Transparency", "Evolution"];
  return (
    <>
      <section className="section two-col ronkverse-chaos">
        <Universe small />
        <div>
          <p className="eyebrow">A UNIVERSE DESIGNED TO EVOLVE</p>
          <h2>BEAUTIFULLY<br /><span>CALCULATED CHAOS.</span></h2>
          <p className="lead">Beyond Gaming. Beyond Blockchain. Beyond the Moon.</p>
          <p>From interactive entertainment and evolving collectibles to innovative economic systems and real-world connections, RonkeMoon is laying the foundation for something far bigger than its name suggests.</p>
          <p>The RonkeVerse is expanding, our ambitions are multiplying, and apparently, nobody remembered to install the brakes.</p>
        </div>
      </section>
      <section className="section two-col">
        <article>
          <p className="eyebrow">OUR VISION</p>
          <h3>An interconnected universe.</h3>
          <p>A universe of digital experiences that continues to expand through innovation, entertainment, and community participation.</p>
        </article>
        <article>
          <p className="eyebrow">OUR MISSION</p>
          <h3>Ambitious ideas. Accessible experiences.</h3>
          <p>Build products with meaningful utility, encourage collaboration, and create an environment where people can participate in the evolution of the RonkVerse.</p>
        </article>
      </section>
      <section className="section">
        <h2>WHAT <span>DRIVES US.</span></h2>
        <div className="value-list">
          {values.map((value, index) => (
            <div key={value}><span>0{index + 1}</span><h3>{value}</h3><span aria-hidden="true">&gt;</span></div>
          ))}
        </div>
        <Link className="button outline" href="/explore/roadmap">VIEW OUR ROADMAP &gt;</Link>
      </section>
    </>
  );
}

function ExperiencesContent() {
  return (
    <section className="section">
      <div className="feature-experience">
        <div className="playing-cards" aria-hidden="true">
          <img className="blackjack-card blackjack-card-bj1" src="/images/bj1.jpeg" alt="" loading="lazy" />
          <img className="blackjack-card blackjack-card-bj2" src="/images/bj2.jpeg" alt="" loading="lazy" />
        </div>
        <div>
          <span className="pill">IN DEVELOPMENT</span>
          <h2>BLACKJACK.<br /><span>THE FIRST HAND<br />IS COMING.</span></h2>
          <p>A familiar game. A new universe. Our proposed first gaming experience combines interactive gameplay, challenges, and community participation.</p>
          <ul>
            <li>Interactive Blackjack gameplay</li>
            <li>Quest-based challenges</li>
            <li>Community events</li>
            <li>Future competitive experiences</li>
          </ul>
          <p className="fine">Planned features are subject to development. Any real-money functionality will depend on applicable licensing, regulatory approvals, security reviews, and jurisdictional restrictions.</p>
          <Link className="text-link" href="/community">Follow project updates &gt;</Link>
        </div>
      </div>
      <div className="ronkets-feature">
        <SiteImage src="/images/pets3d.png" alt="3D Ronkets pets in the RonkVerse" />
        <div>
          <p className="eyebrow">RONKETS</p>
          <h3>THE RONKEVERSE WILDLIFE COLLECTION</h3>
          <p className="lead">PERFECTLY IMPERFECT. UNIQUELY RONKET.</p>
          <p>An extraordinary collection of cosmic companions with peculiar habits, colorful personalities, and absolutely no respect for the laws of nature.</p>
        </div>
      </div>
      <div className="future-block future-block-centered">
        <span className="eyebrow">CONCEPT &amp; PLANNING</span>
        <h2>SOMETHING STIRS<br /><span>BEYOND THE MOON.</span></h2>
        <p>Unidentified projects. Unexplained developments. Strange transmissions from the furthest reaches of the RonkeVerse.</p>
        <p>Our exploration has uncovered something rather extraordinary. When the time is right, you'll understand why we've been so quiet.</p>
        <Link className="button outline" href="/community">MONITOR TRANSMISSIONS →</Link>
      </div>
    </section>
  );
}

function HallOfRonkeContent() {
  const memes = [
    "flat_digital_artwork1.jpg",
    "file_00000000febc81fd814f099e19b2f1a4.png",
    "file_00000000e61481fda270295b1224d610.png",
    "file_00000000e50081fd8658f2aee6f537e8.png",
    "file_00000000e3d481fd9e3679788e7a3dd5.png",
    "file_00000000db8c81fdbf0efeca612c3c14.png",
    "file_00000000ccd081fdb8a9aacaa90e91d5.png",
    "file_00000000a93081fd80b70a65d9abab50.png",
    "file_00000000a39881fd97d7c9b59c9ff740.png",
    "file_000000006ebc81fda61cb3a3ea4d9828.png",
    "file_0000000049d881fda598c914618f21f5.png",
    "file_000000002c3881fd9ce3876b672aed35.png",
  ];

  return (
    <div className="hall-page">
      <section className="section hall-ledger" id="living-record">
        <div className="hall-opening">
          <div className="hall-opening-copy">
            <p className="eyebrow">A LIVING LEDGER / A LASTING LEGACY</p>
            <h2>EVERY MOMENT<br /><span>COUNTS.</span></h2>
            <p className="lead">The Hall of Ronke preserves our journey through an evolving public ledger of achievements, awards, and rewards.</p>
            <p>One more layer of transparency, accountability, and entertainment — with original creative resources for everyone to enjoy.</p>
          </div>
          <aside className="hall-ledger-seal" aria-label="Public archive, open and growing">
            <span className="hall-ledger-seal-mark" aria-hidden="true">R</span>
            <span className="eyebrow">THE PUBLIC RECORD</span>
            <strong>OPEN<br />&amp; GROWING</strong>
            <span>Updated as the story unfolds.</span>
          </aside>
        </div>
        <div className="hall-archive-stats" aria-label="Archive overview">
          <div><strong>03</strong><span>LEDGER CATEGORIES</span></div>
          <div><strong>{memes.length.toString().padStart(2, "0")}</strong><span>MEMES IN THE DEPOT</span></div>
          <div><strong>FREE</strong><span>PUBLIC RESOURCES</span></div>
        </div>
      </section>

      <section className="section hall-records" aria-labelledby="hall-records-title">
        <div className="hall-section-heading">
          <div>
            <p className="eyebrow">01—03 / THE LIVING RECORD</p>
            <h2 id="hall-records-title">THE STORY,<br /><span>ON RECORD.</span></h2>
          </div>
          <p>Good records earn their place. We’ll publish each entry when its details are ready to be shared and checked.</p>
        </div>
        <div className="hall-record-grid">
          <article className="hall-record-card" id="achievements">
            <span className="hall-record-number">01 / ACHIEVEMENTS</span>
            <span className="hall-record-icon" aria-hidden="true">✳</span>
            <h3>THE MILESTONES</h3>
            <p>A permanent home for unlocked achievements, completed objectives, and defining moments across the RonkeVerse.</p>
            <div className="hall-record-status"><span /> RECORDS BEING CURATED</div>
          </article>
          <article className="hall-record-card" id="awards">
            <span className="hall-record-number">02 / AWARDS</span>
            <span className="hall-record-icon" aria-hidden="true">✧</span>
            <h3>THE HONORS</h3>
            <p>A place to celebrate distinctions and recognition earned along the way. No award records have been published here yet.</p>
            <div className="hall-record-status"><span /> AWAITING VERIFIED ENTRIES</div>
          </article>
          <article className="hall-record-card" id="rewards">
            <span className="hall-record-number">03 / REWARDS</span>
            <span className="hall-record-icon" aria-hidden="true">◇</span>
            <h3>THE REWARD LEDGER</h3>
            <p>A transparent history of distributed rewards, incentives, and community benefits. No distributions are listed yet.</p>
            <div className="hall-record-status"><span /> AWAITING PUBLIC RECORDS</div>
          </article>
        </div>
        <div className="hall-record-note">
          <span className="eyebrow">THE RONKE RULE</span>
          <p>No invented wins. No mystery math. Just a growing record, with the details that matter made clear.</p>
        </div>
      </section>

      <section className="section hall-meme-depot" id="meme-depot" aria-labelledby="meme-depot-title">
        <div className="hall-section-heading">
          <div>
            <p className="eyebrow">04 / FREE PUBLIC RESOURCES</p>
            <h2 id="meme-depot-title">MEME DEPOT<br /><span>2.0</span></h2>
          </div>
          <p>Original RonkeMoon memes, straight from the archive. Download them, share them, make them yours — the depot is open to everyone.</p>
        </div>
        <div className="hall-meme-grid">
          {memes.map((filename, index) => {
            const src = `/memesronke/${filename}`;
            const number = String(index + 1).padStart(2, "0");

            return (
              <a className="hall-meme-card" href={src} download={filename} key={filename} aria-label={`Download RonkeMoon meme ${number}`}>
                <span className="hall-meme-image">
                  <SiteImage src={src} alt={`RonkeMoon meme artwork ${number}`} />
                  <span className="hall-meme-download">DOWNLOAD <span aria-hidden="true">&darr;</span></span>
                </span>
                <span className="hall-meme-caption"><span>RONKE MEME / {number}</span><span>ORIGINAL ARTWORK</span></span>
              </a>
            );
          })}
        </div>
        <p className="hall-meme-footnote">Free to download, enjoy, share, and reuse. Please keep it kind and keep the RonkeMoon spirit intact.</p>
      </section>
    </div>
  );
}

function RoadmapContent() {
  const stages = [
    { name: "FOUNDATION", lead: "The Ronkeverse needs its Ronkians & Ronktards.", items: ["Establish the RonkeMoon brand", "Introduce the official website", "Build our community presence", "Share the ecosystem vision"] },
    { name: "DEVELOPMENT", lead: "Turning ideas into experiences.", items: ["Develop core products and experiences", "Explore new ecosystem utilities", "Strengthen community engagement", "Establish meaningful collaborations"] },
    { name: "LAUNCH", lead: "The universe comes alive.", items: ["Introduce initial products", "Host community events", "Expand ecosystem participation", "Continue developing new experiences"] },
    { name: "EXPANSION", lead: "Beyond the known universe.", items: ["Introduce additional products", "Explore three gaming initiatives", "Develop future ecosystem utilities", "Expand strategic partnerships", "Grow the global RonkVerse community"] },
  ];
  const pillars = [
    "Brand & Foundation", "Core Development", "Community & Engagement", "Partnerships & Collaboration",
    "Product Launch & Utility", "Marketing Expansion", "Ecosystem Growth", "Additional Products",
    "Gaming Initiatives", "International Expansion",
  ];
  return (
    <section className="section">
      <p className="lead">Four stages. Ten connected pillars.</p>
      <p>The direction of our ecosystem and the milestones we aim to achieve. Each stage supports the next.</p>
      <div className="roadmap-list">
        {stages.map((stage, index) => (
          <article id={`stage-${index}`} key={stage.name}>
            <span className="stage-num">0{index + 1}</span>
            <div>
              <p className="eyebrow">STAGE 0{index + 1}</p>
              <h2>{stage.name}</h2>
              <p className="lead">{stage.lead}</p>
              <ul>{stage.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <span className="pill">PLANNED DIRECTION</span>
          </article>
        ))}
      </div>
      <h2>TEN CONNECTED <span>PILLARS.</span></h2>
      <div className="pillars">
        {pillars.map((pillar, index) => <div key={pillar}><span>{String(index + 1).padStart(2, "0")}</span>{pillar}</div>)}
      </div>
      <div className="two-col separated">
        <div>
          <p className="eyebrow">THE CENTER OF THE UNIVERSE</p>
          <h3>AMAS / ASK ME ANYTHING SYSTEM</h3>
          <p>Open discussion, project updates, feedback, and meaningful participation as the RonkVerse evolves.</p>
        </div>
        <div>
          <p className="eyebrow">THE PEOPLE BEHIND THE VISION</p>
          <h3>OPERATOR ZERO</h3>
          <p>Co-Developer - Systems, Technology, Architecture</p>
          <h3>EMPLOYEE 13</h3>
          <p>Co-Developer - Strategy, Operations, Deployment</p>
        </div>
      </div>
      <p className="notice">The roadmap represents intended development directions, not a guarantee of products, dates, financial outcomes, or features. Targets may change with development, security, regulatory considerations, resources, and priorities.</p>
    </section>
  );
}

function InvestorsContent() {
  const pathways = [
    {
      title: "Partner / Whitelist",
      description: "Strategic ecosystem partnerships, collaborative initiatives, and potential future early-access consideration.",
      note: "Whitelist consideration does not guarantee allocation, access, or investment participation.",
    },
    {
      title: "Equity Investor",
      description: "Potential company equity participation, business development, and long-term corporate partnerships.",
      note: "Subject to eligibility checks, formal documentation, applicable securities laws, and approved offering terms.",
    },
    {
      title: "Operations Investor",
      description: "Product development, technology infrastructure, operational expansion, and strategic project support.",
      note: "Subject to due diligence and formal agreements. No financial return is implied or guaranteed.",
    },
  ];
  return (
    <section className="section">
      <div className="investor-intro">
        <p className="eyebrow">SHARED AMBITION / STRATEGIC PARTNERSHIP</p>
        <p className="lead">Extraordinary growth begins where shared ambition meets strategic collaboration.</p>
        <p>We actively seek strategic partnerships with eligible investors, forward-thinking organizations, and industry innovators who share our long-term ambitions. Together, we aim to combine expertise, resources, and ingenuity to create opportunities that extend beyond what any of us could achieve independently.</p>
      </div>
      <div className="investor-art">
        <SiteImage src="/images/curated/investors-alignment.png" alt="RonkeMoon investor visual artwork" />
        <div>
          <span className="eyebrow">CAPITAL / CURIOSITY / CONNECTION</span>
          <p>Behind every successful launch is someone who believed before liftoff.</p>
        </div>
      </div>
      <div className="investor-grid">
        {pathways.map((pathway, index) => (
          <article className="investor-card" key={pathway.title}>
            <p className="eyebrow">PATHWAY 0{index + 1}</p>
            <h3>{pathway.title}</h3>
            <p>{pathway.description}</p>
            <a className="text-link" href="#inquiry">Express interest</a>
            <p className="fine">{pathway.note}</p>
          </article>
        ))}
      </div>
      <div id="inquiry"><Inquiry /></div>
      <p className="notice">Information is provided for general informational purposes only. It does not constitute an offer to sell securities, an invitation to invest, or financial advice. Any opportunity will be made available through appropriate legal processes and formal documentation.</p>
    </section>
  );
}

const roninWallets = [
  { label: "Primary Ronin", address: "0xa07c7fa6ed39516a9f70c0f0b59cfab0bdaef989" },
  { label: "Secondary Ronin", address: "0xecb02b1f3befa81888630c8a59f81f9378bfc9ec" },
] as const;

async function getRonBalances() {
  const rpc = process.env.RONIN_RPC_URL;
  if (!rpc) return [];
  try {
    const balances = await Promise.all(roninWallets.map(async (wallet) => {
      const response = await fetch(rpc, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getBalance", params: [wallet.address, "latest"] }), next: { revalidate: 60 } });
      const json = await response.json();
      const ron = Number(BigInt(json.result ?? "0x0")) / 1e18;
      return { ...wallet, ron };
    }));
    return balances;
  } catch { return []; }
}

type PortfolioAsset = { address?: string; walletLabel?: string; symbol: string; quantity: number; usd: number | null; network: string; source: string; };

const trackedRoninTokens = [["RONKEMOON","0x837536A8Ddb719B2B753bC773a1C367B3594B12c",18],["USDC","0x0B7007c13325C48911F73A2daD5FA5dCBf808aDc",6],["WRON","0xe514d9DEB7966c8BE0ca922de8a064264eA6bcd4",18],["SLP","0xa8754b9Fa15fc18BB59458815510E40a12cD2014",0],["CAG","0x06f7481D937Eb637d7d9DEeDf175957d5D881397",18],["ROCKVERSE","0xb1C4C1aa740702223c667C6d2fBAEfBe27087594",18],["ROCKE","0x02cdb0E57C4a2B3959906447118d2B108F1373f8",18],["RONKA","0x885C4e7C864a632cE741AeBA2c688B139Bbbf835",18],["HORSKE","0xc0Ca45c2e9448D3876Ca86220B2418C719298396",18],["LIV","0xfd538f6581E62C3f114D5fA261434F476A3343A6",18],["COCK","0x8FD6b3FA81ADf438FEeb857E0b8aEd5f74f718ad",18],["MEMEKE","0x02300f68AfCC5d3Fb76180e1815E55c41b56BcF4",18],["DARKSIDE","0xE7cC3ca8849Af7ADfDEa365CDBE5f6d633d4af20",18],["CWGUILD","0x58DB02f56D53De7ee816904aA205D222b242F7b4",18],["RMILLIO","0xaD543dd44706D7914449bB99b1eed07fdB9BE1aC",18],["PEPITOS","0xb103A158E4C2a7eB1fF51AB1919e0B22122f6E3F",18],["SUSHI","0x68f272Fd13dBdc03314DE5A79aEF90A2d970FbE7",18],["BCT","0xf6A884bd1c6812dEb9D1529425C470271061b22B",18],["RONKESTR","0x404533a09BF281199CE6b0eF60b7eff7123FF8dC",18],["RONCAT","0x0147C860a6FC57be28BFf8e1343903A422e7e52e",18],["NICO","0xF4c32597647f5A6662FA414e4EF4595922D3f6c7",18],["EMOKE","0xA23a517ECE0fA252a3A83489eDeE2c62d45B8C27",18]] as const;

const transferTopic = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
async function rpcCall(rpc: string, method: string, params: unknown[]) {
  const response = await fetch(rpc, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }), next: { revalidate: 60 } });
  return (await response.json()).result;
}
async function getDirectRoninAssets(): Promise<PortfolioAsset[]> {
  const rpc = process.env.RONIN_RPC_URL;
  if (!rpc) return [];
  try {
    const latest = Number.parseInt(await rpcCall(rpc, "eth_blockNumber", []), 16);
    const from = `0x${Math.max(0, latest - 50000).toString(16)}`;
    const contracts = new Set<string>(trackedRoninTokens.map(([, address]) => address));
    for (const wallet of roninWallets) {
      const padded = `0x${wallet.address.slice(2).padStart(64, "0")}`;
      for (const topics of [[transferTopic, padded], [transferTopic, null, padded]]) {
        const logs = await rpcCall(rpc, "eth_getLogs", [{ fromBlock: from, toBlock: "latest", topics }]) ?? [];
        for (const log of logs) if (log.address) contracts.add(log.address);
      }
    }
    const assets: PortfolioAsset[] = [];
    for (const address of contracts) {
      const known = trackedRoninTokens.find(([, token]) => token.toLowerCase() === address.toLowerCase());
      const decimalsRaw = await rpcCall(rpc, "eth_call", [{ to: address, data: "0x313ce567" }, "latest"]);
      const decimals = decimalsRaw ? Number(BigInt(decimalsRaw)) : Number(known?.[2] ?? 18);
      const cleanSymbol = known?.[0] ?? `${address.slice(0, 8)}...`;
            for (const wallet of roninWallets) {
        const padded = wallet.address.slice(2).padStart(64, "0");
        const raw = await rpcCall(rpc, "eth_call", [{ to: address, data: `0x70a08231${padded}` }, "latest"]);
        const quantity = Number(BigInt(raw || "0x0")) / 10 ** decimals;
        if (quantity) assets.push({ address, walletLabel: wallet.label, symbol: cleanSymbol, quantity, usd: null, network: "Ronin", source: "Ronin RPC" });
      }
    }
    const addresses = assets.map((asset) => asset.address).filter(Boolean).join(",");
    const prices: any = addresses ? await fetch(`https://api.geckoterminal.com/api/v2/simple/networks/ronin/token_price/${addresses}`, { headers: { accept: "application/json" }, next: { revalidate: 300 } }).then((response) => response.ok ? response.json() : {}).catch(() => ({})) : {};
    const priceMap = prices?.data?.attributes?.token_prices ?? {};
    const unpricedAddresses = [...new Set(
      assets
        .map((asset) => asset.address?.toLowerCase())
        .filter((address): address is string => Boolean(address) && !priceMap[address as string]),
    )];
    await Promise.all(unpricedAddresses.map(async (address) => {
      try {
        const response = await fetch(`https://api.geckoterminal.com/api/v2/networks/ronin/tokens/${address}`, { headers: { accept: "application/json" }, next: { revalidate: 300 } });
        if (!response.ok) return;
        const details: any = await response.json();
        const price = details?.data?.attributes?.price_usd;
        if (price !== undefined && price !== null) priceMap[address] = String(price);
      } catch {}
    }));
    return assets.map((asset) => {
      const price = asset.address ? priceMap[asset.address.toLowerCase()] : null;
      return { ...asset, usd: price ? asset.quantity * Number(price) : null };
    });
  } catch { return []; }
}

type NftAsset = {
  contract: string;
  tokenId: string;
  name: string;
  image: string | null;
  walletLabel: string;
  standard: "ERC-721" | "ERC-1155";
  balance: number;
};

type NftWalletCollection = {
  walletLabel: string;
  walletAddress: string;
  totalCount: number | null;
  ronkeverseCount: number | null;
  nfts: NftAsset[];
};

type AlchemyNft = {
  contract?: { address?: string; name?: string; tokenType?: string };
  tokenId?: string;
  id?: { tokenId?: string };
  name?: string;
  image?: { cachedUrl?: string | null; pngUrl?: string | null; thumbnailUrl?: string | null; originalUrl?: string | null };
  tokenUri?: string | null;
  raw?: { tokenUri?: string | null };
  balance?: string | number;
};

type AlchemyNftsResponse = {
  totalCount?: number;
  ownedNfts?: AlchemyNft[];
};

function resolveMetadataUrl(uri: string) {
  if (uri.startsWith("ipfs://")) return `https://ipfs.io/ipfs/${uri.slice(7)}`;
  return uri;
}

async function getRoninNfts(): Promise<NftWalletCollection[]> {
  const alchemyKey = process.env.ALCHEMY_API_KEY;
  const ronkeverseContract = "0x810b6d1374ac7ba0e83612e7d49f49a13f1de019";
  const emptyCollections = roninWallets.map((wallet) => ({
    walletLabel: wallet.label,
    walletAddress: wallet.address,
    totalCount: null,
    ronkeverseCount: null,
    nfts: [],
  }));
  if (!alchemyKey) {
    console.error("ALCHEMY_API_KEY is not configured; NFT previews are unavailable.");
    return emptyCollections;
  }

  const walletResults = await Promise.all(roninWallets.map(async (wallet) => {
    const collection: NftWalletCollection = {
      walletLabel: wallet.label,
      walletAddress: wallet.address,
      totalCount: null,
      ronkeverseCount: null,
      nfts: [],
    };
    const fetchOwnedNfts = async (ronkeverseOnly: boolean): Promise<AlchemyNftsResponse | null> => {
      const url = new URL(`https://ronin-mainnet.g.alchemy.com/nft/v3/${alchemyKey}/getNFTsForOwner`);
      url.searchParams.set("owner", wallet.address);
      url.searchParams.set("withMetadata", "true");
      url.searchParams.set("pageSize", ronkeverseOnly ? "11" : "12");
      url.searchParams.set("excludeFilters", "SPAM");
      url.searchParams.set("orderBy", "transferTime");
      if (ronkeverseOnly) url.searchParams.set("contractAddresses[]", ronkeverseContract);

      try {
        const response = await fetch(url.toString(), { headers: { accept: "application/json" }, next: { revalidate: 300 } });
        if (!response.ok) {
          console.error(`NFT ${ronkeverseOnly ? "Ronkeverse collection" : "wallet inventory"} lookup failed for ${wallet.label} with status ${response.status}`);
          return null;
        }
        return await response.json() as AlchemyNftsResponse;
      } catch (error) {
        console.error(`Failed to retrieve ${ronkeverseOnly ? "Ronkeverse collection" : "wallet inventory"} for ${wallet.label}:`, error);
        return null;
      }
    };

    const [inventoryData, ronkeverseData] = await Promise.all([
      fetchOwnedNfts(false),
      fetchOwnedNfts(true),
    ]);
    collection.totalCount = typeof inventoryData?.totalCount === "number" && Number.isFinite(inventoryData.totalCount)
      ? inventoryData.totalCount
      : null;
    collection.ronkeverseCount = typeof ronkeverseData?.totalCount === "number" && Number.isFinite(ronkeverseData.totalCount)
      ? ronkeverseData.totalCount
      : null;
    return {
      collection,
      inventoryNfts: inventoryData?.ownedNfts ?? [],
      ronkeverseNfts: ronkeverseData?.ownedNfts ?? [],
    };
  }));

  const legacySamples: Array<{ walletAddress: string; nft: AlchemyNft }> = [];
  const sampledCollections = new Set<string>();
  for (const result of walletResults) {
    for (const nft of result.inventoryNfts) {
      const contract = String(nft.contract?.address ?? "").toLowerCase();
      const image = nft.image?.cachedUrl ?? nft.image?.pngUrl ?? nft.image?.thumbnailUrl ?? nft.image?.originalUrl;
      if (!contract || contract === ronkeverseContract || !image || sampledCollections.has(contract)) continue;
      sampledCollections.add(contract);
      legacySamples.push({ walletAddress: result.collection.walletAddress, nft });
      if (legacySamples.length === 2) break;
    }
    if (legacySamples.length === 2) break;
  }

  for (const result of walletResults) {
    const selectedNfts = [
      ...result.ronkeverseNfts
        .filter((nft) => String(nft.contract?.address ?? "").toLowerCase() === ronkeverseContract)
        .slice(0, 11),
      ...legacySamples
        .filter((sample) => sample.walletAddress === result.collection.walletAddress)
        .map((sample) => sample.nft),
    ];
    for (const nft of selectedNfts) {
      const contract = String(nft.contract?.address ?? "");
      const tokenId = String(nft.tokenId ?? nft.id?.tokenId ?? "").replace(/^0x/, "");
      if (!contract || !tokenId) continue;

      let name = String(nft.name ?? nft.contract?.name ?? `NFT #${tokenId}`);
      let rawImage = nft.image?.cachedUrl ?? nft.image?.pngUrl ?? nft.image?.thumbnailUrl ?? nft.image?.originalUrl ?? null;
      const standard = nft.contract?.tokenType === "ERC1155" ? "ERC-1155" : "ERC-721";

      if (!name || name === nft.contract?.name || (!rawImage && nft.tokenUri)) {
        try {
          const metadataUrl = resolveMetadataUrl(String(nft.tokenUri ?? nft.raw?.tokenUri ?? ""));
          if (metadataUrl) {
            const metadataResponse = await fetch(metadataUrl, { next: { revalidate: 3600 } });
            if (metadataResponse.ok) {
              const metadata: any = await metadataResponse.json();
              name = String(metadata.name ?? name);
              rawImage = metadata.image ? String(metadata.image) : rawImage;
            }
          }
        } catch {}
      }

      const balance = Number.parseInt(String(nft.balance ?? "1"), 10) || 1;
      if (standard === "ERC-1155" && !rawImage) {
        rawImage = `https://cdn.axieinfinity.com/marketplace-website/materials/${tokenId}.png`;
      }
      result.collection.nfts.push({
        contract,
        tokenId,
        name,
        image: rawImage ? resolveMetadataUrl(rawImage) : null,
        walletLabel: result.collection.walletLabel,
        standard,
        balance,
      });
    }
  }
  return walletResults.map((result) => result.collection);
}

async function HoldingsContent() {
  const balances = await getRonBalances();
  const assets = await getDirectRoninAssets();
  const nftCollections = await getRoninNfts();
  const totalNftCount = nftCollections.every((collection) => collection.totalCount !== null)
    ? nftCollections.reduce((sum, collection) => sum + (collection.totalCount ?? 0), 0)
    : null;
  return (
    <section className="section">
      <div className="section-title">
        <h2>RONKEMOON <span>HOLDINGS.</span></h2>
        <span className="pill">LIVE MARKET PRICES</span>
      </div>
      <p>This static dashboard captures wallet quantities and NFT counts during the last site build. Market prices are checked through GeckoTerminal when the page loads and about every 60 seconds while it is open.</p>
      <nav className="holdings-section-nav" aria-label="Holdings sections">
        <a href="#asset-holdings">VIEW ASSETS <span aria-hidden="true">↓</span></a>
        <a href="#nft-holdings">VIEW NFTS <span aria-hidden="true">↓</span></a>
      </nav>
      <div id="asset-holdings">
        <LiveHoldingsAssets assets={assets} wallets={balances} />
      </div>
      <div className="nft-holdings" id="nft-holdings">
        <div className="nft-holdings-heading">
          <div>
            <p className="eyebrow">RONKEVERSE COLLECTION FIRST</p>
            <h3>VERIFIED NFT HOLDINGS</h3>
          </div>
          <span>{totalNftCount !== null ? `${totalNftCount.toLocaleString("en-US")} NFTS ACROSS BOTH WALLETS` : "PER-WALLET COUNTS"}</span>
        </div>
        {nftCollections.map((collection) => (
          <section className="nft-wallet-preview" key={collection.walletAddress}>
            <div className="nft-wallet-preview-heading">
              <div>
                <p className="eyebrow">{collection.walletLabel}</p>
                <strong>{collection.totalCount === null ? "NFT total unavailable" : `${collection.totalCount.toLocaleString("en-US")} NFTs`}</strong>
                <p className="nft-preview-count">
                  {collection.ronkeverseCount !== null && `${collection.ronkeverseCount.toLocaleString("en-US")} Ronkeverse NFTs held. `}
                  Showing {collection.nfts.length} sample {collection.nfts.length === 1 ? "NFT" : "NFTs"} from this wallet.
                </p>
              </div>
              <a href={`https://app.roninchain.com/address/${collection.walletAddress}`} target="_blank" rel="noopener noreferrer">
                EXPLORE FULL WALLET ON RONIN &gt;
              </a>
            </div>
            {collection.nfts.length ? (
              <div className="nft-holdings-grid">
                {collection.nfts.map((nft) => (
                  <article className="nft-holdings-card" key={`${nft.walletLabel}-${nft.contract}-${nft.tokenId}`}>
                    {nft.image ? (
                      <img src={resolveMetadataUrl(nft.image)} alt={nft.name} loading="lazy" />
                    ) : (
                      <div className="nft-placeholder" aria-hidden="true">NFT</div>
                    )}
                    <div>
                      <span>{nft.walletLabel}</span>
                      <strong>{nft.name}</strong>
                      <small>#{nft.tokenId} / {nft.standard}{nft.standard === "ERC-1155" ? ` / x${nft.balance}` : ""}</small>
                      <a href={`https://app.roninchain.com/token/${nft.contract}?a=${nft.tokenId}`} target="_blank" rel="noopener noreferrer">VIEW ON RONIN &gt;</a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="nft-holdings-empty">NFT preview unavailable right now. Use the Ronin link above to explore the wallet.</div>
            )}
          </section>
        ))}
      </div>
      <p className="notice">This dashboard covers only specifically designated public wallets. Values are estimates and may change. It does not necessarily represent all assets, liabilities, reserves, off-chain holdings, or obligations. It is not an audited financial statement, proof of solvency, or a guarantee of financial performance.</p>
    </section>
  );
}

function CommunityContent() {
  return (
    <section className="section community-hub">
      <div className="community-hub-intro">
        <p className="eyebrow">OFFICIAL COMMUNITY CHANNELS</p>
        <h2>FIND YOUR<br /><span>PEOPLE.</span></h2>
        <p className="lead">Join the RonkeVerse on Discord, and follow the official RonkeMoon account on X.</p>
      </div>
      <div className="community-channel-grid">
        <a className="community-channel-card" href="https://discord.gg/RVy35mGncY" target="_blank" rel="noopener noreferrer">
          <span className="community-channel-mark" aria-hidden="true">
            <svg className="community-channel-icon" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.445.866-.608 1.254a18.27 18.27 0 0 0-5.487 0c-.164-.396-.406-.878-.618-1.254a.077.077 0 0 0-.078-.037A19.74 19.74 0 0 0 3.67 4.37a.07.07 0 0 0-.032.027C.533 8.955-.319 13.401.099 17.792a.083.083 0 0 0 .031.056 19.9 19.9 0 0 0 6.011 3.034.078.078 0 0 0 .085-.027c.463-.634.875-1.302 1.227-2.004.021-.042.001-.091-.043-.108a13.16 13.16 0 0 1-1.872-.892.078.078 0 0 1-.008-.13c.125-.094.251-.192.371-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.1.246.198.372.294a.078.078 0 0 1-.007.129 12.3 12.3 0 0 1-1.873.892c-.043.017-.063.067-.042.108.358.701.77 1.369 1.226 2.003a.078.078 0 0 0 .085.028 19.84 19.84 0 0 0 6.019-3.034.078.078 0 0 0 .031-.056c.5-5.08-.838-9.489-3.549-13.395a.061.061 0 0 0-.031-.027ZM8.02 14.86c-1.182 0-2.157-1.085-2.157-2.416 0-1.33.956-2.416 2.157-2.416 1.21 0 2.176 1.095 2.157 2.416 0 1.33-.956 2.416-2.157 2.416Zm7.97 0c-1.181 0-2.156-1.085-2.156-2.416 0-1.33.956-2.416 2.156-2.416 1.21 0 2.176 1.095 2.157 2.416 0 1.33-.947 2.416-2.157 2.416Z" />
            </svg>
          </span>
          <span className="community-channel-copy">
            <span className="eyebrow">LIVE COMMUNITY</span>
            <strong>RONKEVERSE ON DISCORD</strong>
            <span>Join fellow explorers, share ideas, and keep up with community conversations.</span>
            <span className="community-channel-cta">JOIN DISCORD <span aria-hidden="true">↗</span></span>
          </span>
        </a>
        <a className="community-channel-card" href="https://x.com/ronkemoon" target="_blank" rel="noopener noreferrer">
          <span className="community-channel-mark community-channel-mark-x" aria-hidden="true">
            <svg className="community-channel-icon" viewBox="0 0 24 24">
              <path d="M18.901 1.153h3.68l-8.04 9.19 9.46 12.504h-7.406l-5.8-7.584-6.64 7.584H.473l8.598-9.83L.473 1.153h7.594l5.245 6.94zm-1.292 19.5h2.039L6.486 3.232H4.298z" />
            </svg>
          </span>
          <span className="community-channel-copy">
            <span className="eyebrow">OFFICIAL ACCOUNT</span>
            <strong>FOLLOW RONKEMOON</strong>
            <span>Follow official announcements, project news, and new developments as they are shared.</span>
            <span className="community-channel-cta">FOLLOW ON X <span aria-hidden="true">↗</span></span>
          </span>
        </a>
      </div>
      <p className="community-hub-note">Discord is for community conversation; X carries official news and announcements. Any additional verified channels will be listed here.</p>
    </section>
  );
}

function NoticesContent() {
  return (
    <section className="section legal transparency-statement">
      <div className="transparency-statement-heading">
        <p className="eyebrow">CORRECTION &amp; ACCOUNTABILITY</p>
        <h2>Statement of Correction &amp; <span>Accountability</span></h2>
        <time dateTime="2026-12-27">December 27, 2026</time>
      </div>

      <div className="transparency-statement-layout">
        <div className="transparency-retraction-art">
          <SiteImage
            src="/ret.jpeg"
            alt="RonkeMoon correction and accountability statement"
            loading="eager"
          />
        </div>
        <div className="transparency-statement-body">
          <p className="transparency-lead">To our community, holders and supporters,</p>
          <p>We sincerely apologize for an inaccurate statement made in our original RonkeMoon launch announcement regarding our claim of “96.2%+ Backing Locked.” We formally retract that statement.</p>
          <p>Prior to launch, our understanding, based on preliminary communications with contract creator @gr3nk, was that approximately $3,000–$3,300 would be sufficient to acquire the entire one-billion-token supply. Acting in good faith on that understanding, we committed over $4,500 at launch, only to acquire approximately 80% of the total supply. Despite committing an additional $1,500 or more now, we were only able to increase that figure to approximately 82%.</p>
          <p>An unintentional miscommunication resulted in our inability to accurately forecast the true acquisition cost. There was never any intention to mislead, deceive or misrepresent our position to the community.</p>
          <p>Nevertheless, the responsibility for verifying the information we publish ultimately rests with us. We accept that responsibility without assigning blame to others.</p>
          <p>Moving forward, our second-layer economic models will be developed around a revised foundation of 75% of the total token supply, with a corresponding backing-lock target of 75%. We will distinguish between acquired and locked supply and verify these figures before making further public representations.</p>
          <p>We recognize that transparency is not simply a promise; it is a responsibility that must be demonstrated through our actions. We are committed to strengthening our verification procedures to prevent a recurrence of this mistake.</p>
          <p>We will take this experience as a valuable lesson, an opportunity to grow, and a foundation upon which to build a more accountable and transparent organization.</p>
          <p>To everyone who has placed their trust in RonkeMoon, we sincerely apologize. You deserve accuracy, honesty and accountability from us at every stage of this journey.</p>
          <p>We cannot undo the mistake, but we can learn from it, correct it and demonstrate our commitment to doing better.</p>
        </div>
      </div>

      <div className="transparency-signoff">
        <strong>With sincere apologies and appreciation,</strong>
        <span>Ronke Moon LLC</span>
        <em>Ownership &amp; Management</em>
      </div>

      <div className="transparency-disclosures">
        <h3>Project &amp; investor notices</h3>
        <p>RonkeMoon is an evolving ecosystem. Planned experiences, features, and roadmap milestones are subject to change. No launch date or financial outcome is guaranteed.</p>
        <h3>Investment information</h3>
        <p>This website provides general information. It is not financial advice, an offer to sell securities, or an invitation to deposit funds. Any investment opportunity requires eligibility checks, formal documentation, and applicable legal processes.</p>
        <h3>Responsible gaming</h3>
        <p>Blackjack is in development. Any real-money features depend on licensing, regulatory approval, security review, and jurisdictional restrictions. No real-money gameplay is available on this website.</p>
        <h3>Holdings disclosure</h3>
        <p>Published holdings, when available, cover designated wallets only. They are not an audited statement or proof of solvency.</p>
        <h3>Privacy</h3>
        <p>The inquiry form sends your name, email, optional company, country, investor category, and description of interest to RonkeMoon's Supabase database with your consent. These details are used to review and respond to your inquiry. Inquiry records are not publicly accessible. This site does not currently provide user accounts.</p>
        <h3>Terms &amp; policies</h3>
        <p>Full Terms of Service and a formal Privacy Policy are pending publication. No transactional services are currently available.</p>
      </div>
    </section>
  );
}

function PageContent({ slug }: { slug: PageSlug }) {
  switch (slug) {
    case "community":
      return <CommunityContent />;
    case "experiences":
      return <ExperiencesContent />;
    case "holdings":
      return <HoldingsContent />;
    case "hall-of-ronke":
      return <HallOfRonkeContent />;
    case "investors":
      return <InvestorsContent />;
    case "notices":
      return <NoticesContent />;
    case "roadmap":
      return <RoadmapContent />;
    case "ronkverse":
      return <RonkverseContent />;
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug: slugSegments } = await params;
  const requestedRoute = slugSegments?.join("/") ?? "";
  const groupedRouteSlugs: Record<string, PageSlug> = {
    "explore/ronkverse": "ronkverse",
    "explore/experiences": "experiences",
    "explore/hall-of-ronke": "hall-of-ronke",
    "explore/roadmap": "roadmap",
    "transparency/investors": "investors",
    "transparency/holdings": "holdings",
    "transparency/notices": "notices",
  };
  const slug = groupedRouteSlugs[requestedRoute] ?? (slugSegments?.length === 1 ? slugSegments[0] : "");
  if (!isPageSlug(slug)) notFound();

  return (
    <>
      <PageHero slug={slug} />
      {slug !== "ronkverse" && slug !== "experiences" ? <ArtTriptych page={slug} /> : null}
      <PageContent slug={slug} />
    </>
  );
}

























