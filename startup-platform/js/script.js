/* ============================================================
   STARTUP INVESTOR PLATFORM — JavaScript
   ============================================================ */

// ======================= DATA STORE =======================
const STARTUPS = [
    {
        id: 'nova-ai',
        name: 'Nova AI',
        sector: 'AI & ML',
        logo: '🤖',
        logoColor: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
        tagline: 'Next-generation artificial intelligence for enterprise automation',
        description: 'Nova AI builds cutting-edge machine learning models that autonomously optimize business workflows. Our platform reduces operational costs by 40% through intelligent process automation and predictive analytics.',
        founder: 'Dr. Sarah Chen',
        totalProfit: '$12.5M',
        revenue: '$28M ARR',
        fundingNeeded: '$50M',
        fundingRaised: '$75M',
        fundingStage: 'Series B',
        equityOffered: 8,
        valuation: '$420M',
        profitRange: 'high',
        businessModel: 'SaaS subscription model with enterprise licensing. Revenue streams include platform subscriptions, API usage fees, and custom AI model development for Fortune 500 clients.',
        growthMetrics: ['300% YoY revenue growth', '2,500+ enterprise clients', '99.9% uptime SLA', '45 countries served', 'NPS score of 78'],
        contactEmail: 'invest@nova-ai.com',
        featured: true
    },
    {
        id: 'medisync',
        name: 'MediSync',
        sector: 'Healthcare',
        logo: '🏥',
        logoColor: 'linear-gradient(135deg, #00b894, #00cec9)',
        tagline: 'Revolutionizing patient care through connected health platforms',
        description: 'MediSync connects patients, doctors, and hospitals through a unified digital health platform. Our EHR integration enables real-time health monitoring and AI-driven diagnostics.',
        founder: 'Dr. James Rodriguez',
        totalProfit: '$8.2M',
        revenue: '$18M ARR',
        fundingNeeded: '$30M',
        fundingRaised: '$45M',
        fundingStage: 'Series A',
        equityOffered: 12,
        valuation: '$180M',
        profitRange: 'medium',
        businessModel: 'B2B SaaS platform for healthcare providers with per-patient pricing. Additional revenue from data analytics services and medical device integrations.',
        growthMetrics: ['200% YoY growth', '500+ hospital partnerships', '10M+ patients served', 'FDA approved algorithms', '95% patient satisfaction'],
        contactEmail: 'invest@medisync.health',
        featured: true
    },
    {
        id: 'fincrypt',
        name: 'FinCrypt',
        sector: 'FinTech',
        logo: '💎',
        logoColor: 'linear-gradient(135deg, #f9ca24, #f0932b)',
        tagline: 'Secure decentralized finance for the next billion users',
        description: 'FinCrypt provides enterprise-grade blockchain infrastructure for financial institutions. Our protocol enables instant cross-border payments at 1/100th the cost of traditional systems.',
        founder: 'Alex Nakamura',
        totalProfit: '$15.8M',
        revenue: '$35M ARR',
        fundingNeeded: '$80M',
        fundingRaised: '$120M',
        fundingStage: 'Series B',
        equityOffered: 6,
        valuation: '$800M',
        profitRange: 'high',
        businessModel: 'Transaction fee model with enterprise licensing. Revenue from payment processing, DeFi protocol fees, and institutional custody services.',
        growthMetrics: ['500% YoY transaction volume', '$2B+ processed monthly', '40+ banking partners', 'Licensed in 25 jurisdictions', 'Zero security breaches'],
        contactEmail: 'investors@fincrypt.io',
        featured: true
    },
    {
        id: 'learnverse',
        name: 'LearnVerse',
        sector: 'EdTech',
        logo: '📚',
        logoColor: 'linear-gradient(135deg, #e17055, #fd79a8)',
        tagline: 'Immersive VR-powered education for the digital generation',
        description: 'LearnVerse uses virtual reality and AI to create immersive educational experiences. Students learn 3x faster through interactive 3D environments and personalized learning paths.',
        founder: 'Maria Santos',
        totalProfit: '$3.1M',
        revenue: '$9M ARR',
        fundingNeeded: '$20M',
        fundingRaised: '$15M',
        fundingStage: 'Series A',
        equityOffered: 15,
        valuation: '$65M',
        profitRange: 'medium',
        businessModel: 'B2B2C model with school district subscriptions and direct-to-consumer VR learning packages. Content licensing and course marketplace commissions.',
        growthMetrics: ['400% user growth', '1M+ active students', '5,000+ courses', '200+ school partners', '92% completion rate'],
        contactEmail: 'funding@learnverse.edu',
        featured: true
    },
    {
        id: 'shopflow',
        name: 'ShopFlow',
        sector: 'E-commerce',
        logo: '🛒',
        logoColor: 'linear-gradient(135deg, #00cec9, #0984e3)',
        tagline: 'AI-powered personalization engine for e-commerce platforms',
        description: 'ShopFlow\'s recommendation engine increases conversion rates by 35% through real-time buyer behavior analysis and dynamic product merchandising.',
        founder: 'David Park',
        totalProfit: '$6.7M',
        revenue: '$22M ARR',
        fundingNeeded: '$40M',
        fundingRaised: '$55M',
        fundingStage: 'Series B',
        equityOffered: 10,
        valuation: '$280M',
        profitRange: 'high',
        businessModel: 'Revenue-share model based on incremental sales generated. Enterprise SaaS subscriptions and managed services for large retailers.',
        growthMetrics: ['250% revenue growth', '10,000+ merchants', '$5B GMV influenced', '35% avg conversion lift', 'Integration with 50+ platforms'],
        contactEmail: 'invest@shopflow.com',
        featured: false
    },
    {
        id: 'greenpower',
        name: 'GreenPower',
        sector: 'Green Energy',
        logo: '🌱',
        logoColor: 'linear-gradient(135deg, #00b894, #55efc4)',
        tagline: 'Smart grid solutions for sustainable energy distribution',
        description: 'GreenPower builds intelligent energy management systems that optimize renewable energy distribution. Our AI-driven smart grid reduces energy waste by 30%.',
        founder: 'Emma Johansson',
        totalProfit: '$4.5M',
        revenue: '$14M ARR',
        fundingNeeded: '$60M',
        fundingRaised: '$35M',
        fundingStage: 'Series A',
        equityOffered: 14,
        valuation: '$120M',
        profitRange: 'medium',
        businessModel: 'Utility partnership model with revenue from energy optimization savings. Hardware-as-a-service for smart grid components and data analytics subscriptions.',
        growthMetrics: ['180% YoY growth', '50+ utility partners', '2M+ homes served', '30% energy waste reduction', 'Carbon neutral operations'],
        contactEmail: 'invest@greenpower.energy',
        featured: false
    },
    {
        id: 'codeweave',
        name: 'CodeWeave',
        sector: 'Technology',
        logo: '⚡',
        logoColor: 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
        tagline: 'Low-code platform enabling 10x faster software development',
        description: 'CodeWeave empowers non-technical teams to build enterprise applications 10x faster. Our visual development platform generates production-ready code with built-in security.',
        founder: 'Ryan Mitchell',
        totalProfit: '$9.3M',
        revenue: '$25M ARR',
        fundingNeeded: '$45M',
        fundingRaised: '$60M',
        fundingStage: 'Series B',
        equityOffered: 9,
        valuation: '$350M',
        profitRange: 'high',
        businessModel: 'Tiered SaaS subscriptions from SMB to enterprise. Marketplace revenue from third-party extensions and templates.',
        growthMetrics: ['350% developer adoption growth', '50K+ applications built', '15K+ enterprise customers', '99.95% uptime', 'SOC 2 Type II certified'],
        contactEmail: 'invest@codeweave.dev',
        featured: true
    },
    {
        id: 'neurahealth',
        name: 'NeuraHealth',
        sector: 'Healthcare',
        logo: '🧬',
        logoColor: 'linear-gradient(135deg, #a29bfe, #6c5ce7)',
        tagline: 'AI diagnostics that detect diseases 5 years earlier',
        description: 'NeuraHealth uses deep learning to analyze medical imaging and genomic data, enabling early detection of cancer, cardiac conditions, and neurological disorders.',
        founder: 'Dr. Priya Sharma',
        totalProfit: '$5.8M',
        revenue: '$16M ARR',
        fundingNeeded: '$35M',
        fundingRaised: '$40M',
        fundingStage: 'Series A',
        equityOffered: 11,
        valuation: '$200M',
        profitRange: 'medium',
        businessModel: 'Per-scan licensing to hospitals and clinics. Enterprise contracts for health systems and pharmaceutical research partnerships.',
        growthMetrics: ['98.5% diagnostic accuracy', '1,000+ hospitals', '50M+ scans analyzed', '15 FDA clearances', '5 breakthrough designations'],
        contactEmail: 'invest@neurahealth.ai',
        featured: false
    },
    {
        id: 'paystream',
        name: 'PayStream',
        sector: 'FinTech',
        logo: '💳',
        logoColor: 'linear-gradient(135deg, #0984e3, #00cec9)',
        tagline: 'Embedded payments infrastructure for modern platforms',
        description: 'PayStream provides embeddable payment solutions that any platform can integrate in minutes. Support for 150+ currencies with real-time settlement.',
        founder: 'Michael Torres',
        totalProfit: '$11.2M',
        revenue: '$30M ARR',
        fundingNeeded: '$70M',
        fundingRaised: '$90M',
        fundingStage: 'Series B',
        equityOffered: 7,
        valuation: '$550M',
        profitRange: 'high',
        businessModel: 'Transaction-based pricing with volume discounts. Premium features include fraud prevention, compliance tools, and treasury management.',
        growthMetrics: ['400% payment volume growth', '$10B+ processed annually', '25K+ platforms', '150+ currencies', '<50ms processing latency'],
        contactEmail: 'invest@paystream.io',
        featured: false
    },
    {
        id: 'skillforge',
        name: 'SkillForge',
        sector: 'EdTech',
        logo: '🎓',
        logoColor: 'linear-gradient(135deg, #fdcb6e, #e17055)',
        tagline: 'Corporate upskilling platform with AI-driven career pathing',
        description: 'SkillForge helps enterprises upskill their workforce with personalized learning programs, skill gap analysis, and AI-driven career development paths.',
        founder: 'Lisa Chen',
        totalProfit: '$2.8M',
        revenue: '$8M ARR',
        fundingNeeded: '$15M',
        fundingRaised: '$12M',
        fundingStage: 'Seed',
        equityOffered: 18,
        valuation: '$42M',
        profitRange: 'low',
        businessModel: 'Per-seat enterprise subscriptions with premium analytics and custom content creation services. Certification marketplace revenue.',
        growthMetrics: ['500% enterprise adoption', '200K+ learners', '500+ enterprises', '85% skill improvement rate', '3x employee retention impact'],
        contactEmail: 'invest@skillforge.io',
        featured: false
    },
    {
        id: 'urbanmove',
        name: 'UrbanMove',
        sector: 'Technology',
        logo: '🚀',
        logoColor: 'linear-gradient(135deg, #e17055, #f9ca24)',
        tagline: 'Smart urban mobility platform for next-gen cities',
        description: 'UrbanMove integrates autonomous vehicles, micro-mobility, and public transit into a unified mobility-as-a-service platform for smart cities.',
        founder: 'Carlos Mendez',
        totalProfit: '$1.9M',
        revenue: '$7M ARR',
        fundingNeeded: '$25M',
        fundingRaised: '$18M',
        fundingStage: 'Seed',
        equityOffered: 20,
        valuation: '$55M',
        profitRange: 'low',
        businessModel: 'Commission-based marketplace model for transit providers. City government contracts for mobility data analytics and infrastructure optimization.',
        growthMetrics: ['600% rider growth', '15+ city partnerships', '5M+ rides completed', '40% CO2 reduction', 'Winner of Smart City Award 2025'],
        contactEmail: 'invest@urbanmove.city',
        featured: false
    },
    {
        id: 'carbonzero',
        name: 'CarbonZero',
        sector: 'Green Energy',
        logo: '♻️',
        logoColor: 'linear-gradient(135deg, #00cec9, #00b894)',
        tagline: 'Carbon credit marketplace powered by blockchain verification',
        description: 'CarbonZero operates a transparent carbon credit marketplace using blockchain for verification. Enabling corporations to achieve net-zero commitments with verifiable offsets.',
        founder: 'Anna Petrov',
        totalProfit: '$3.6M',
        revenue: '$11M ARR',
        fundingNeeded: '$40M',
        fundingRaised: '$28M',
        fundingStage: 'Series A',
        equityOffered: 13,
        valuation: '$150M',
        profitRange: 'medium',
        businessModel: 'Marketplace transaction fees for carbon credit trading. Enterprise subscription for carbon accounting and compliance reporting tools.',
        growthMetrics: ['350% trading volume growth', '500+ corporate clients', '10M+ tons CO2 offset', 'Verified by 3 standards bodies', 'Partnerships with 20+ governments'],
        contactEmail: 'invest@carbonzero.earth',
        featured: false
    },
    {
        id: 'datavault',
        name: 'DataVault',
        sector: 'Technology',
        logo: '🔐',
        logoColor: 'linear-gradient(135deg, #636e72, #b2bec3)',
        tagline: 'Enterprise data privacy and compliance automation',
        description: 'DataVault automates data privacy compliance across GDPR, CCPA, and 50+ regulations. Our platform maps data flows and enforces privacy policies in real-time.',
        founder: 'Thomas Anderson',
        totalProfit: '$7.1M',
        revenue: '$19M ARR',
        fundingNeeded: '$35M',
        fundingRaised: '$48M',
        fundingStage: 'Series A',
        equityOffered: 10,
        valuation: '$240M',
        profitRange: 'medium',
        businessModel: 'Enterprise SaaS with compliance tier pricing. Professional services for privacy audits and regulatory gap assessments.',
        growthMetrics: ['280% ARR growth', '2,000+ enterprise clients', '100B+ data records protected', 'Zero compliance failures', 'Awards: Best Privacy Tech 2025'],
        contactEmail: 'invest@datavault.security',
        featured: false
    },
    {
        id: 'quickcart',
        name: 'QuickCart',
        sector: 'E-commerce',
        logo: '📦',
        logoColor: 'linear-gradient(135deg, #fd79a8, #e17055)',
        tagline: 'Instant commerce infrastructure for social platforms',
        description: 'QuickCart enables creators and brands to sell directly on social media with one-click checkout. Our headless commerce engine supports TikTok, Instagram, and YouTube integrations.',
        founder: 'Jessica Wang',
        totalProfit: '$4.2M',
        revenue: '$13M ARR',
        fundingNeeded: '$25M',
        fundingRaised: '$20M',
        fundingStage: 'Seed',
        equityOffered: 16,
        valuation: '$80M',
        profitRange: 'medium',
        businessModel: 'Transaction percentage on each sale plus creator subscription tiers. Brand partnership deals and featured listing revenue.',
        growthMetrics: ['700% GMV growth', '100K+ creator stores', '$500M GMV', '85% repeat purchase rate', '2M+ daily transactions'],
        contactEmail: 'invest@quickcart.shop',
        featured: false
    },
    {
        id: 'synthwave',
        name: 'SynthWave',
        sector: 'AI & ML',
        logo: '🎵',
        logoColor: 'linear-gradient(135deg, #fd79a8, #6c5ce7)',
        tagline: 'Generative AI for professional music and audio production',
        description: 'SynthWave uses generative AI to create royalty-free music, sound effects, and audio content. Enabling creators to produce studio-quality audio in seconds.',
        founder: 'Kevin Nguyen',
        totalProfit: '$2.4M',
        revenue: '$6M ARR',
        fundingNeeded: '$18M',
        fundingRaised: '$10M',
        fundingStage: 'Seed',
        equityOffered: 19,
        valuation: '$38M',
        profitRange: 'low',
        businessModel: 'Freemium SaaS with pro subscriptions for unlimited generation. Enterprise licensing for media companies and streaming platforms.',
        growthMetrics: ['800% user growth', '500K+ creators', '10M+ tracks generated', 'Used by 3 major studios', 'Grammy-nominated productions'],
        contactEmail: 'invest@synthwave.audio',
        featured: false
    },
    {
        id: 'agritech-pro',
        name: 'AgriTech Pro',
        sector: 'Others',
        logo: '🌾',
        logoColor: 'linear-gradient(135deg, #00b894, #fdcb6e)',
        tagline: 'Precision agriculture powered by satellite imagery and AI',
        description: 'AgriTech Pro combines satellite data, IoT sensors, and machine learning to help farmers optimize crop yields while reducing water and fertilizer usage by 40%.',
        founder: 'Robert Kim',
        totalProfit: '$3.9M',
        revenue: '$10M ARR',
        fundingNeeded: '$22M',
        fundingRaised: '$16M',
        fundingStage: 'Seed',
        equityOffered: 17,
        valuation: '$60M',
        profitRange: 'low',
        businessModel: 'Subscription model for farmers and agribusinesses. Data licensing to commodity traders and government agricultural agencies.',
        growthMetrics: ['300% farm adoption', '50K+ farms onboarded', '10M+ acres monitored', '40% resource savings', 'Used in 30+ countries'],
        contactEmail: 'invest@agritechpro.com',
        featured: false
    }
];

const INVESTORS = [
    {
        id: 'inv-1',
        name: 'Victoria Sterling',
        avatar: 'VS',
        avatarColor: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
        profession: 'Managing Partner',
        company: 'Apex Ventures',
        focusSectors: ['AI & ML', 'Technology', 'FinTech'],
        totalInvestments: 47,
        totalInvested: '$340M',
        phone: '+1 (555) 234-5678',
        email: 'victoria@apexventures.com',
        linkedin: 'https://linkedin.com/in/victorias',
        bio: 'Former CTO of Google Cloud with 20+ years in enterprise technology. Passionate about backing AI-first companies that are reshaping industries at scale.'
    },
    {
        id: 'inv-2',
        name: 'Marcus Chen',
        avatar: 'MC',
        avatarColor: 'linear-gradient(135deg, #00b894, #00cec9)',
        profession: 'General Partner',
        company: 'Horizon Capital',
        focusSectors: ['Healthcare', 'Green Energy', 'AI & ML'],
        totalInvestments: 35,
        totalInvested: '$280M',
        phone: '+1 (555) 345-6789',
        email: 'marcus@horizoncapital.com',
        linkedin: 'https://linkedin.com/in/marcusc',
        bio: 'Board-certified physician turned venture capitalist. Focused on health-tech and sustainability. Previously led $2B healthcare fund at Sequoia.'
    },
    {
        id: 'inv-3',
        name: 'Sarah Nakamura',
        avatar: 'SN',
        avatarColor: 'linear-gradient(135deg, #f9ca24, #f0932b)',
        profession: 'Founding Partner',
        company: 'Catalyst Fund',
        focusSectors: ['FinTech', 'E-commerce', 'Technology'],
        totalInvestments: 52,
        totalInvested: '$410M',
        phone: '+1 (555) 456-7890',
        email: 'sarah@catalystfund.vc',
        linkedin: 'https://linkedin.com/in/sarahn',
        bio: 'Early investor in Stripe, Square, and Shopify. Forbes Midas List 2024. Specializes in marketplace and financial infrastructure companies.'
    },
    {
        id: 'inv-4',
        name: 'James Rodriguez',
        avatar: 'JR',
        avatarColor: 'linear-gradient(135deg, #e17055, #fd79a8)',
        profession: 'Senior Partner',
        company: 'Pinnacle Partners',
        focusSectors: ['EdTech', 'AI & ML', 'Healthcare'],
        totalInvestments: 28,
        totalInvested: '$195M',
        phone: '+1 (555) 567-8901',
        email: 'james@pinnaclepartners.com',
        linkedin: 'https://linkedin.com/in/jamesr',
        bio: 'Former Head of Education at Microsoft. Deeply passionate about democratizing education through technology. Mentor at Y Combinator.'
    },
    {
        id: 'inv-5',
        name: 'Emily Zhang',
        avatar: 'EZ',
        avatarColor: 'linear-gradient(135deg, #0984e3, #00cec9)',
        profession: 'Investment Director',
        company: 'TechStars Capital',
        focusSectors: ['Technology', 'E-commerce', 'Green Energy'],
        totalInvestments: 41,
        totalInvested: '$320M',
        phone: '+1 (555) 678-9012',
        email: 'emily@techstarscapital.com',
        linkedin: 'https://linkedin.com/in/emilyz',
        bio: 'Stanford MBA with deep expertise in consumer technology and sustainable commerce. Previously VP of Product at Amazon and led investments at a16z.'
    },
    {
        id: 'inv-6',
        name: 'Alexander Petrov',
        avatar: 'AP',
        avatarColor: 'linear-gradient(135deg, #636e72, #b2bec3)',
        profession: 'Chief Investment Officer',
        company: 'Nordic Ventures',
        focusSectors: ['Green Energy', 'Healthcare', 'Technology'],
        totalInvestments: 33,
        totalInvested: '$250M',
        phone: '+1 (555) 789-0123',
        email: 'alex@nordicventures.eu',
        linkedin: 'https://linkedin.com/in/alexp',
        bio: 'Based in Stockholm, focused on European climate-tech and deep-tech startups. Board member of 8 companies. Advocate for responsible AI development.'
    },
    {
        id: 'inv-7',
        name: 'Priya Kapoor',
        avatar: 'PK',
        avatarColor: 'linear-gradient(135deg, #fd79a8, #e17055)',
        profession: 'Venture Partner',
        company: 'Global Seed Fund',
        focusSectors: ['FinTech', 'AI & ML', 'EdTech'],
        totalInvestments: 62,
        totalInvested: '$180M',
        phone: '+1 (555) 890-1234',
        email: 'priya@globalseed.fund',
        linkedin: 'https://linkedin.com/in/priyak',
        bio: 'Seed-stage specialist with a portfolio of 60+ startups across 3 continents. Angel investor since 2015. Regular speaker at TechCrunch Disrupt.'
    },
    {
        id: 'inv-8',
        name: 'Daniel O\'Brien',
        avatar: 'DO',
        avatarColor: 'linear-gradient(135deg, #a29bfe, #6c5ce7)',
        profession: 'Managing Director',
        company: 'Atlas Growth Equity',
        focusSectors: ['E-commerce', 'Technology', 'FinTech'],
        totalInvestments: 39,
        totalInvested: '$520M',
        phone: '+1 (555) 901-2345',
        email: 'daniel@atlasgrowth.com',
        linkedin: 'https://linkedin.com/in/danielo',
        bio: 'Growth-stage investor focused on helping Series B+ companies scale to IPO. Former Goldman Sachs MD. Led the IPO of 12 technology companies.'
    }
];

// Sector configurations
const SECTORS = {
    'Technology': { icon: '💻', color: '#6c5ce7' },
    'Healthcare': { icon: '🏥', color: '#00b894' },
    'FinTech': { icon: '💰', color: '#f9ca24' },
    'EdTech': { icon: '📚', color: '#e17055' },
    'E-commerce': { icon: '🛒', color: '#00cec9' },
    'AI & ML': { icon: '🤖', color: '#a29bfe' },
    'Green Energy': { icon: '🌱', color: '#55efc4' },
    'Others': { icon: '🌐', color: '#636e72' }
};

// ======================= UTILITY FUNCTIONS =======================

/** Format funding stage to CSS class */
function getBadgeClass(stage) {
    const map = {
        'Seed': 'badge-seed',
        'Pre-Seed': 'badge-pre-seed',
        'Series A': 'badge-series-a',
        'Series B': 'badge-series-b'
    };
    return map[stage] || 'badge-seed';
}

/** Create startup card HTML */
function createStartupCard(startup) {
    return `
        <div class="startup-card" onclick="navigateToDetail('${startup.id}')" data-sector="${startup.sector}" data-stage="${startup.fundingStage}" data-profit="${startup.profitRange}" data-equity="${startup.equityOffered}">
            <div class="card-header">
                <div class="card-logo" style="background: ${startup.logoColor}">${startup.logo}</div>
                <div class="card-info">
                    <h3>${startup.name}</h3>
                    <span class="card-sector">${startup.sector}</span>
                </div>
            </div>
            <p class="card-description">${startup.description}</p>
            <div class="card-footer">
                <span class="funding-badge ${getBadgeClass(startup.fundingStage)}">● ${startup.fundingStage}</span>
                <span class="card-valuation">${startup.valuation}</span>
            </div>
        </div>
    `;
}

/** Create investor card HTML */
function createInvestorCard(investor) {
    return `
        <div class="investor-card">
            <div class="investor-top">
                <div class="investor-avatar" style="background: ${investor.avatarColor}">${investor.avatar}</div>
                <div>
                    <div class="investor-name">${investor.name}</div>
                    <div class="investor-title">${investor.profession}</div>
                    <div class="investor-company">${investor.company}</div>
                </div>
            </div>
            <p class="investor-bio">${investor.bio}</p>
            <div class="investor-stats">
                <div class="investor-stat">
                    <div class="num">${investor.totalInvestments}</div>
                    <div class="lbl">Investments</div>
                </div>
                <div class="investor-stat">
                    <div class="num">${investor.totalInvested}</div>
                    <div class="lbl">Total Invested</div>
                </div>
            </div>
            <div class="investor-focus">
                <div class="investor-focus-title">Investment Focus</div>
                <div class="focus-tags">
                    ${investor.focusSectors.map(s => `<span class="focus-tag">${s}</span>`).join('')}
                </div>
            </div>
            <div class="investor-links">
                <a href="mailto:${investor.email}" class="investor-link" title="Email">✉</a>
                <a href="tel:${investor.phone}" class="investor-link" title="Phone">☎</a>
                <a href="${investor.linkedin}" target="_blank" class="investor-link" title="LinkedIn">in</a>
            </div>
        </div>
    `;
}

/** Navigate to detail page */
function navigateToDetail(id) {
    window.location.href = `startup-details.html?id=${id}`;
}

/** Get URL parameters */
function getUrlParam(key) {
    return new URLSearchParams(window.location.search).get(key);
}

// ======================= THEME TOGGLE =======================
function initTheme() {
    const saved = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ======================= NAVIGATION =======================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks?.classList.toggle('active');
    });

    // Close menu on link click
    navLinks?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navLinks?.classList.remove('active');
        });
    });
}

// ======================= HERO CAROUSEL =======================
function initCarousel() {
    const track = document.querySelector('.carousel-track');
    if (!track) return;

    const featured = STARTUPS.filter(s => s.featured);

    // Build slides
    const slideColors = [
        'radial-gradient(ellipse at center, rgba(108,92,231,0.3) 0%, rgba(10,10,15,0.95) 70%)',
        'radial-gradient(ellipse at center, rgba(0,184,148,0.3) 0%, rgba(10,10,15,0.95) 70%)',
        'radial-gradient(ellipse at center, rgba(249,202,36,0.25) 0%, rgba(10,10,15,0.95) 70%)',
        'radial-gradient(ellipse at center, rgba(225,112,85,0.25) 0%, rgba(10,10,15,0.95) 70%)',
        'radial-gradient(ellipse at center, rgba(0,206,201,0.25) 0%, rgba(10,10,15,0.95) 70%)',
        'radial-gradient(ellipse at center, rgba(162,155,254,0.25) 0%, rgba(10,10,15,0.95) 70%)'
    ];

    track.innerHTML = featured.map((startup, i) => `
        <div class="carousel-slide">
            <div class="slide-bg">
                <div class="slide-bg-gradient" style="background: ${slideColors[i % slideColors.length]}"></div>
            </div>
            <div class="slide-content">
                <span class="slide-badge">🏆 Top Funded Startup</span>
                <div class="slide-logo" style="background: ${startup.logoColor}">${startup.logo}</div>
                <h2 class="slide-name">${startup.name}</h2>
                <p class="slide-sector">${startup.sector}</p>
                <p class="slide-tagline">${startup.tagline}</p>
                <div class="slide-funding">💰 ${startup.fundingRaised} Raised</div>
                <div class="slide-actions">
                    <button class="btn btn-primary" onclick="navigateToDetail('${startup.id}')">View Details →</button>
                    <button class="btn btn-secondary" onclick="navigateToDetail('${startup.id}')">Invest Now</button>
                </div>
            </div>
        </div>
    `).join('');

    // Build dots
    const dotsContainer = document.querySelector('.carousel-dots');
    if (dotsContainer) {
        dotsContainer.innerHTML = featured.map((_, i) =>
            `<button class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></button>`
        ).join('');
    }

    let currentSlide = 0;
    const totalSlides = featured.length;

    function goToSlide(index) {
        currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    // Auto-slide
    let autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);

    function resetAutoSlide() {
        clearInterval(autoSlide);
        autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
    }

    // Arrow controls
    document.querySelector('.carousel-arrow.prev')?.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        resetAutoSlide();
    });

    document.querySelector('.carousel-arrow.next')?.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        resetAutoSlide();
    });

    // Dot controls
    dotsContainer?.addEventListener('click', (e) => {
        const dot = e.target.closest('.carousel-dot');
        if (dot) {
            goToSlide(parseInt(dot.dataset.index));
            resetAutoSlide();
        }
    });

    // Touch/swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goToSlide(currentSlide + 1);
            else goToSlide(currentSlide - 1);
            resetAutoSlide();
        }
    }, { passive: true });
}

// ======================= CATEGORY SECTIONS =======================
function initCategorySections() {
    const container = document.getElementById('category-sections');
    if (!container) return;

    const sectorOrder = ['Technology', 'AI & ML', 'FinTech', 'Healthcare', 'EdTech', 'E-commerce', 'Green Energy', 'Others'];

    container.innerHTML = sectorOrder.map(sector => {
        const startups = STARTUPS.filter(s => s.sector === sector);
        if (startups.length === 0) return '';

        const sectorConfig = SECTORS[sector];
        return `
            <section class="category-section animate-on-scroll">
                <div class="container">
                    <div class="category-header">
                        <div class="category-title">
                            <div class="category-icon" style="color: ${sectorConfig.color}">${sectorConfig.icon}</div>
                            <div>
                                <h2>${sector}</h2>
                                <span class="count">${startups.length} startup${startups.length > 1 ? 's' : ''}</span>
                            </div>
                        </div>
                        <a href="search.html?sector=${encodeURIComponent(sector)}" class="view-all-link">View All →</a>
                    </div>
                    <div class="scroll-container">
                        ${startups.map(s => createStartupCard(s)).join('')}
                    </div>
                </div>
            </section>
        `;
    }).join('');
}

// ======================= ANIMATED COUNTERS =======================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
    const target = el.getAttribute('data-target');
    const isNumber = /^\d+$/.test(target.replace(/[,$BMK+]/g, ''));
    const prefix = target.match(/^[^\d]*/)[0];
    const suffix = target.match(/[^\d]*$/)[0];
    const numStr = target.replace(/[^\d.]/g, '');
    const targetNum = parseFloat(numStr);

    if (isNaN(targetNum)) {
        el.textContent = target;
        return;
    }

    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(targetNum * eased);

        el.textContent = prefix + current.toLocaleString() + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

// ======================= SEARCH & FILTER =======================
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const sectorFilter = document.getElementById('filter-sector');
    const stageFilter = document.getElementById('filter-stage');
    const profitFilter = document.getElementById('filter-profit');
    const equityFilter = document.getElementById('filter-equity');
    const resultsGrid = document.getElementById('search-results');
    const resultsCount = document.getElementById('results-count');
    const applyBtn = document.getElementById('apply-filters');
    const resetBtn = document.getElementById('reset-filters');

    if (!searchInput || !resultsGrid) return;

    // Check for URL params
    const urlSector = getUrlParam('sector');
    if (urlSector && sectorFilter) {
        sectorFilter.value = urlSector;
    }

    function filterStartups() {
        const query = searchInput.value.toLowerCase().trim();
        const sector = sectorFilter?.value || '';
        const stage = stageFilter?.value || '';
        const profit = profitFilter?.value || '';
        const equity = equityFilter?.value || '';

        let results = STARTUPS.filter(s => {
            const matchesQuery = !query || s.name.toLowerCase().includes(query) || s.description.toLowerCase().includes(query) || s.sector.toLowerCase().includes(query);
            const matchesSector = !sector || s.sector === sector;
            const matchesStage = !stage || s.fundingStage === stage;
            const matchesProfit = !profit || s.profitRange === profit;
            const matchesEquity = !equity || (() => {
                const eq = s.equityOffered;
                if (equity === 'low') return eq <= 10;
                if (equity === 'medium') return eq > 10 && eq <= 15;
                if (equity === 'high') return eq > 15;
                return true;
            })();

            return matchesQuery && matchesSector && matchesStage && matchesProfit && matchesEquity;
        });

        if (resultsCount) {
            resultsCount.textContent = `${results.length} startup${results.length !== 1 ? 's' : ''} found`;
        }

        if (results.length === 0) {
            resultsGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1/-1;">
                    <div class="no-results-icon">🔍</div>
                    <h3>No startups found</h3>
                    <p>Try adjusting your search or filters to find what you're looking for.</p>
                </div>
            `;
        } else {
            resultsGrid.innerHTML = results.map(s => createStartupCard(s)).join('');
        }
    }

    // Event listeners
    searchInput.addEventListener('input', debounce(filterStartups, 300));
    applyBtn?.addEventListener('click', filterStartups);
    resetBtn?.addEventListener('click', () => {
        searchInput.value = '';
        if (sectorFilter) sectorFilter.value = '';
        if (stageFilter) stageFilter.value = '';
        if (profitFilter) profitFilter.value = '';
        if (equityFilter) equityFilter.value = '';
        filterStartups();
    });

    // Initial render
    filterStartups();
}

/** Debounce utility */
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// ======================= STARTUP DETAIL PAGE =======================
function initDetailPage() {
    const detailContainer = document.getElementById('startup-detail');
    if (!detailContainer) return;

    const startupId = getUrlParam('id');
    const startup = STARTUPS.find(s => s.id === startupId);

    if (!startup) {
        detailContainer.innerHTML = `
            <div class="no-results" style="padding-top: 100px;">
                <div class="no-results-icon">😕</div>
                <h3>Startup not found</h3>
                <p>The startup you're looking for doesn't exist or has been removed.</p>
                <a href="index.html" class="btn btn-primary" style="margin-top: 20px;">← Back to Home</a>
            </div>
        `;
        return;
    }

    // Update page title
    document.title = `${startup.name} — VentureLens`;

    detailContainer.innerHTML = `
        <!-- Hero Section -->
        <section class="detail-hero">
            <div class="container">
                <div class="detail-hero-inner">
                    <div class="detail-logo" style="background: ${startup.logoColor}">${startup.logo}</div>
                    <div class="detail-info">
                        <h1>${startup.name}</h1>
                        <div class="detail-meta">
                            <span class="meta-item"><span class="icon">📁</span> ${startup.sector}</span>
                            <span class="meta-item"><span class="icon">👤</span> ${startup.founder}</span>
                            <span class="meta-item"><span class="icon">📧</span> ${startup.contactEmail}</span>
                            <span class="funding-badge ${getBadgeClass(startup.fundingStage)}">● ${startup.fundingStage}</span>
                        </div>
                        <p class="detail-tagline">${startup.tagline}</p>
                        <div class="detail-actions">
                            <button class="btn btn-primary btn-lg" onclick="openInvestModal()">💎 Invest Now</button>
                            <a href="mailto:${startup.contactEmail}" class="btn btn-secondary btn-lg">✉ Contact Founder</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Metrics Section -->
        <section class="metrics-section">
            <div class="container">
                <div class="metrics-grid">
                    <div class="metric-card animate-on-scroll">
                        <div class="metric-label">Total Profit</div>
                        <div class="metric-value" style="color: var(--success)">${startup.totalProfit}</div>
                        <div class="metric-change positive">↑ Growing</div>
                    </div>
                    <div class="metric-card animate-on-scroll">
                        <div class="metric-label">Annual Revenue</div>
                        <div class="metric-value" style="color: var(--primary-light)">${startup.revenue}</div>
                        <div class="metric-change positive">↑ Recurring</div>
                    </div>
                    <div class="metric-card animate-on-scroll">
                        <div class="metric-label">Funding Needed</div>
                        <div class="metric-value" style="color: var(--warning)">${startup.fundingNeeded}</div>
                        <div class="metric-change">Current Round</div>
                    </div>
                    <div class="metric-card animate-on-scroll">
                        <div class="metric-label">Valuation</div>
                        <div class="metric-value gradient-text">${startup.valuation}</div>
                        <div class="metric-change positive">↑ Pre-money</div>
                    </div>
                    <div class="metric-card animate-on-scroll">
                        <div class="metric-label">Funding Raised</div>
                        <div class="metric-value" style="color: var(--secondary)">${startup.fundingRaised}</div>
                        <div class="metric-change positive">↑ To date</div>
                    </div>
                    <div class="metric-card animate-on-scroll">
                        <div class="metric-label">Equity Offered</div>
                        <div class="metric-value" style="color: var(--accent)">${startup.equityOffered}%</div>
                        <div class="metric-change">This round</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Content Grid -->
        <div class="container">
            <div class="detail-content">
                <!-- Main Content -->
                <div class="detail-main">
                    <div class="detail-section animate-on-scroll">
                        <h2>📋 Business Model</h2>
                        <p>${startup.businessModel}</p>
                    </div>
                    <div class="detail-section animate-on-scroll">
                        <h2>📈 Growth Metrics</h2>
                        <ul>
                            ${startup.growthMetrics.map(m => `<li>${m}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="detail-section animate-on-scroll">
                        <h2>💡 About ${startup.name}</h2>
                        <p>${startup.description}</p>
                    </div>
                </div>

                <!-- Sidebar -->
                <div class="detail-sidebar">
                    <div class="sidebar-card animate-on-scroll">
                        <h3>Investment Overview</h3>
                        <div class="sidebar-info-row">
                            <span class="label">Sector</span>
                            <span class="value">${startup.sector}</span>
                        </div>
                        <div class="sidebar-info-row">
                            <span class="label">Stage</span>
                            <span class="value">${startup.fundingStage}</span>
                        </div>
                        <div class="sidebar-info-row">
                            <span class="label">Valuation</span>
                            <span class="value">${startup.valuation}</span>
                        </div>
                        <div class="sidebar-info-row">
                            <span class="label">Equity</span>
                            <span class="value">${startup.equityOffered}%</span>
                        </div>
                        <div class="sidebar-info-row">
                            <span class="label">Min. Invest</span>
                            <span class="value">$50,000</span>
                        </div>
                    </div>
                    <div class="sidebar-card animate-on-scroll">
                        <h3>Founder</h3>
                        <div class="sidebar-info-row">
                            <span class="label">Name</span>
                            <span class="value">${startup.founder}</span>
                        </div>
                        <div class="sidebar-info-row">
                            <span class="label">Email</span>
                            <span class="value" style="font-size: 0.78rem;">${startup.contactEmail}</span>
                        </div>
                    </div>
                    <div class="sidebar-card animate-on-scroll" style="text-align:center;">
                        <h3>Ready to Invest?</h3>
                        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:16px;">Join our growing community of investors backing the future.</p>
                        <button class="btn btn-primary" style="width:100%;" onclick="openInvestModal()">💎 Invest Now</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Re-init scroll animations for newly created elements
    setTimeout(initScrollAnimations, 100);
}

// ======================= INVESTORS PAGE =======================
function initInvestorsPage() {
    const grid = document.getElementById('investors-grid');
    if (!grid) return;

    grid.innerHTML = INVESTORS.map(inv => createInvestorCard(inv)).join('');
}

// ======================= INVEST MODAL =======================
function openInvestModal() {
    const overlay = document.getElementById('invest-modal');
    if (overlay) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeInvestModal() {
    const overlay = document.getElementById('invest-modal');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function handleInvestSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('invest-name')?.value;
    const email = document.getElementById('invest-email')?.value;
    const amount = document.getElementById('invest-amount')?.value;

    if (name && email && amount) {
        alert(`Thank you, ${name}! Your investment interest of $${parseInt(amount).toLocaleString()} has been recorded. Our team will contact you at ${email} within 24 hours.`);
        closeInvestModal();
        e.target.reset();
    }
}

// ======================= SCROLL ANIMATIONS =======================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => observer.observe(el));
}

// ======================= BACK TO TOP =======================
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ======================= PAGE LOADER =======================
function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => loader.classList.add('hidden'), 300);
        });
    }
}

// ======================= INITIALIZE APP =======================
document.addEventListener('DOMContentLoaded', () => {
    // Global init
    initTheme();
    initNavbar();
    initPageLoader();
    initBackToTop();

    // Page-specific init
    initCarousel();
    initCategorySections();
    initCounters();
    initSearch();
    initDetailPage();
    initInvestorsPage();
    initScrollAnimations();

    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

    // Modal close
    document.getElementById('invest-modal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeInvestModal();
    });
});
