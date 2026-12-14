// Logos prêts à l'emploi : données partagées par la section d'accueil et les pages détaillées.
// Prix : garder identiques à netlify/functions/logo-checkout.mjs.
export const logos = [
    {
        id: "orbe", mockups: [{ src: "/assets/logos/orbe-1.webp", alt: "Tote bags en toile imprimés du logo Orbe" }], name: "Orbe", metier: "Studio créatif", excl: "100 €", nonExcl: "49 €", bg: "#26272B", color: "#FFFFFF",
        idea: "Un monde qui se construit couche par couche, comme un projet créatif. Le point orange, c'est l'étincelle de l'idée.",
        svg: `<svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="lg-orbe-clip"><circle cx="50" cy="50" r="44"/></clipPath></defs><g clip-path="url(#lg-orbe-clip)" fill="#2B4CFF"><rect x="0" y="0" width="100" height="50"/><rect x="0" y="53" width="100" height="8"/><rect x="0" y="65" width="100" height="6"/><rect x="0" y="76" width="100" height="4"/><rect x="0" y="86" width="100" height="3"/></g><circle cx="68" cy="30" r="7" fill="#FF5A2B"/></svg>`,
        word: `<span class="w" style="font-family:'Space Grotesk',sans-serif;font-size:30px;font-weight:600;letter-spacing:-0.03em">orbe</span>`,
    },
    {
        id: "fil-dor", mockups: [{ src: "/assets/logos/fil-dor-1.webp", alt: "Carte de visite Le Fil d’Or posée sur du marbre" }], name: "Le Fil d'Or", metier: "Wedding planner", excl: "240 €", nonExcl: "79 €", bg: "#F7F3EC", color: "#1F3A33",
        idea: "Deux alliances tracées d'un seul fil d'or : le wedding planner relie les mariés, les familles et les prestataires.",
        svg: `<svg width="128" height="98" viewBox="0 0 120 92" aria-hidden="true"><path d="M60 4 L61.6 9.4 L67 11 L61.6 12.6 L60 18 L58.4 12.6 L53 11 L58.4 9.4 Z" fill="#A8823F"/><circle cx="44" cy="56" r="26" fill="none" stroke="#A8823F" stroke-width="2.6"/><circle cx="76" cy="56" r="26" fill="none" stroke="#A8823F" stroke-width="2.6"/><path d="M54.4 41.5 A26 26 0 0 1 67.1 31.6" fill="none" stroke="#F7F3EC" stroke-width="8"/><path d="M54.4 41.5 A26 26 0 0 1 67.1 31.6" fill="none" stroke="#A8823F" stroke-width="2.6"/><path d="M65.6 70.5 A26 26 0 0 1 52.9 80.4" fill="none" stroke="#F7F3EC" stroke-width="8"/><path d="M65.6 70.5 A26 26 0 0 1 52.9 80.4" fill="none" stroke="#A8823F" stroke-width="2.6"/></svg>`,
        word: `<span class="w" style="font-family:'Cormorant Garamond',serif;font-size:34px;font-weight:500;font-style:italic">Le Fil d'Or</span>`,
    },
    {
        id: "braise", mockups: [{ src: "/assets/logos/braise-1.webp", alt: "Pile de cartes de visite noires aux coins arrondis Braise" }], name: "Braise", metier: "Restaurant", excl: "190 €", nonExcl: "69 €", bg: "#26272B", color: "#F4EDE2",
        idea: "Un four à bois vu de face, avec la braise qui rougeoie en son cœur. La chaleur d'une table partagée.",
        svg: `<svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true"><path d="M14 88 L14 62 A46 46 0 0 1 106 62 L106 88" fill="none" stroke="#F4EDE2" stroke-width="6" stroke-linecap="round"/><path d="M28 88 L28 64 A32 32 0 0 1 92 64 L92 88" fill="none" stroke="#F4EDE2" stroke-width="2" stroke-linecap="round" opacity="0.5"/><path d="M40 88 L40 72 A20 20 0 0 1 80 72 L80 88 Z" fill="#D9541E"/><circle cx="60" cy="78" r="8" fill="#F2A341"/><line x1="6" y1="90" x2="114" y2="90" stroke="#F4EDE2" stroke-width="6" stroke-linecap="round"/></svg>`,
        word: `<span class="w" style="font-family:'Fraunces',serif;font-size:30px;font-weight:600;letter-spacing:0.06em">BRAISE</span>`,
    },
    {
        id: "aurore", mockups: [{ src: "/assets/logos/aurore-1.webp", alt: "Carte de visite Aurore sur des pierres et du marbre" }], name: "Aurore", metier: "Céramiste", excl: "150 €", nonExcl: "79 €", bg: "#F3E3D3", color: "#8A3B12",
        idea: "Un soleil levant posé sur l'horizon, comme un bol sur le tour du potier : chaleur, terre et lumière.",
        svg: `<svg width="110" height="55" viewBox="0 0 120 60" aria-hidden="true"><path d="M30 56 A30 30 0 0 1 90 56 Z" fill="#C2410C"/><g stroke="#8A3B12" stroke-width="3" stroke-linecap="round"><line x1="96" y1="56" x2="108" y2="56"/><line x1="93.3" y1="42.2" x2="104.3" y2="37.6"/><line x1="85.5" y1="30.5" x2="93.9" y2="22.1"/><line x1="73.8" y1="22.7" x2="78.4" y2="11.6"/><line x1="60" y1="20" x2="60" y2="8"/><line x1="46.2" y1="22.7" x2="41.6" y2="11.6"/><line x1="34.5" y1="30.5" x2="26.1" y2="22.1"/><line x1="26.7" y1="42.2" x2="15.7" y2="37.6"/><line x1="24" y1="56" x2="12" y2="56"/></g><line x1="8" y1="58.5" x2="112" y2="58.5" stroke="#8A3B12" stroke-width="2"/></svg>`,
        word: `<span class="w" style="font-family:'Fraunces',serif;font-size:46px;font-weight:500;font-style:italic;letter-spacing:-0.02em">Aurore</span>`,
    },
    {
        id: "terra", mockups: [{ src: "/assets/logos/terra-1.webp", alt: "Sac kraft Terra dans la lumière" }, { src: "/assets/logos/terra-2.webp", alt: "Écran d’iPhone affichant le logo Terra" }], name: "Terra", metier: "Torréfacteur", excl: "150 €", nonExcl: "69 €", bg: "#26272B", color: "#FFFFFF",
        idea: "Des collines vues à travers le rond d'une tasse : l'origine du café, de la terre jusqu'au torréfacteur.",
        svg: `<svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="lg-terra-clip"><circle cx="50" cy="50" r="40"/></clipPath></defs><circle cx="50" cy="50" r="47" fill="none" stroke="#fff" stroke-width="2"/><g clip-path="url(#lg-terra-clip)"><circle cx="50" cy="50" r="40" fill="#3A3D45"/><circle cx="64" cy="38" r="9" fill="#FF5A2B"/><path d="M6 72 Q30 48 50 62 T94 56 L94 96 L6 96 Z" fill="#fff"/><path d="M6 82 Q36 66 60 78 T94 74 L94 96 L6 96 Z" fill="#FF5A2B"/></g></svg>`,
        word: `<span class="w" style="font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:600;letter-spacing:0.3em;padding-left:0.3em">TERRA</span>`,
    },
    {
        id: "lueur", mockups: [{ src: "/assets/logos/lueur-1.webp", alt: "Doypack coloré au logo Lueur" }], name: "Lueur", metier: "Maquillage", excl: "150 €", nonExcl: "49 €", bg: "#F8EEEA", color: "#5A1E2B",
        idea: "Un poudrier ouvert dont le miroir capte la lumière. Les reflets rappellent le geste du pinceau sur la pommette.",
        svg: `<svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="40" fill="#5A1E2B"/><circle cx="50" cy="52" r="31" fill="#F3DCD4"/><path d="M33 66 L55 30" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M45 72 L62 44" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><path d="M84 8 L85.8 13.2 L91 15 L85.8 16.8 L84 22 L82.2 16.8 L77 15 L82.2 13.2 Z" fill="#B87A6A"/></svg>`,
        word: `<span class="w" style="font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:500;letter-spacing:0.08em;padding-left:0.08em">LUEUR</span>`,
    },
]
export type Logo = (typeof logos)[number]
