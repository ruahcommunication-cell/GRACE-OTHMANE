// Génère la base de connaissances de l'assistant vocal (ElevenLabs) à partir du contenu du site.
// Usage : node scripts/assistant-connaissances.mjs  →  docs/assistant/connaissances.md
// À relancer (puis réimporter dans ElevenLabs) après chaque ajout de projet, avis ou changement de tarif.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const dir = (d) => readdirSync(join(root, d)).filter((f) => f.endsWith(".json")).map((f) => ({ slug: f.replace(/\.json$/, ""), ...JSON.parse(readFileSync(join(root, d, f), "utf8")) }))
const projects = dir("src/content/projects").sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99))
const exp = dir("src/content/experience").sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
const avis = dir("src/content/testimonials").sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
const tarifs = JSON.parse(readFileSync(join(root, "src/content/tarifs.json"), "utf8"))

// Logos prêts à l'emploi : on lit le fichier TS sans l'exécuter
const logosSrc = readFileSync(join(root, "src/data/logos.ts"), "utf8")
const logos = [...logosSrc.matchAll(/id: "([^"]+)"[\s\S]*?name: "([^"]+)", metier: "([^"]+)", excl: "([^"]+)", nonExcl: "([^"]+)"[\s\S]*?idea: "([^"]+)"/g)]
    .map(([, id, name, metier, excl, nonExcl, idea]) => ({ id, name, metier, excl, nonExcl, idea }))

const L = []
const p = (s = "") => L.push(s)

p("# ruah studio — base de connaissances de l'assistant")
p()
p("## Qui est Grace Othmane")
p("- Grace Othmane est graphiste designer, fondateur de ruah studio (écrit en minuscules), basé à Paris.")
p("- Spécialités : branding, identité visuelle, direction artistique, design d'application, motion design, création de mascottes.")
p("- Slogan : « J'aide les marques à marquer les esprits. »")
p("- Conviction : « Mon travail, c'est que votre marque n'ait plus besoin de s'expliquer. »")
p("- Contact : contact@graceothmane.fr — Instagram : @halloruah — LinkedIn : Grace Othmane.")
p("- Il a travaillé pour des commerces, des marques et des institutions (voir Projets et Parcours).")
p()
p("## Pages du site (pour l'outil montrer_sur_le_site)")
p("- / : accueil (tunnel 3D des projets, motion design, super-pouvoirs, logos à vendre, avis)")
p("- /work : tous les projets — chaque projet a sa page /work/<identifiant> (liste plus bas)")
p("- /about : à propos, parcours professionnel, formations, CV à télécharger")
p("- /tarifs : les packs (menu « Packs »)")
p("- /logos/<identifiant> : un logo prêt à l'emploi de la boutique")
p("- /kit : kit pour les graphistes")
p("- /brief : questionnaire de brief pour démarrer un projet")
p("- /contact : formulaire de contact et prise de rendez-vous")
p()
p("## Projets")
for (const x of projects) {
    p(`### ${x.title} (${x.year}) — page /work/${x.slug}`)
    if (x.client && x.client !== x.title) p(`- Client : ${x.client}`)
    if (x.discipline) p(`- Discipline : ${x.discipline}`)
    if (x.role) p(`- Ce que Grace a fait : ${x.role}`)
    if (x.summary) p(`- En une phrase : ${x.summary}`)
    if (x.overview) p(`- L'histoire : ${x.overview}`)
    if (x.outcome) p(`- Livré : ${x.outcome}`)
    p()
}
p("## Packs et tarifs (page /tarifs)")
p(tarifs.intro)
for (const k of tarifs.packs) {
    p(`### Pack ${k.name} — à partir de ${k.price}${k.featured ? " (le plus choisi)" : ""}`)
    p(`- ${k.tagline}. Délai : ${k.delay}.`)
    for (const i of k.items) p(`- ${i}`)
    p()
}
p("### Options")
for (const o of tarifs.options) p(`- ${o.name} : ${o.price}`)
p()
p("### Conditions")
for (const c of tarifs.conditions) p(`- ${c}`)
p()
p("## Boutique de logos prêts à l'emploi (section Logos / Boutique)")
p("Logos déjà dessinés, vendus en licence non exclusive (moins cher, d'autres peuvent l'acheter) ou exclusive (le logo est retiré de la vente et n'appartient qu'à l'acheteur).")
for (const g of logos) p(`- ${g.name} — pour : ${g.metier} — non exclusif ${g.nonExcl}, exclusif ${g.excl} — page /logos/${g.id} — idée : ${g.idea}`)
p()
p("## Parcours")
for (const e of exp.filter((e) => e.categorie === "Expérience")) p(`- ${e.period} : ${e.role}${e.company ? ", " + e.company : ""}`)
p()
p("## Formations")
for (const e of exp.filter((e) => e.categorie === "Formation")) p(`- ${e.period} : ${e.role}${e.company ? ", " + e.company : ""}`)
p()
p("## Ce que disent les clients")
for (const a of avis) p(`- ${a.name}${a.role ? " (" + a.role + ")" : ""} : ${a.quote}`)
p()

mkdirSync(join(root, "docs/assistant"), { recursive: true })
writeFileSync(join(root, "docs/assistant/connaissances.md"), L.join("\n"))
console.log(`connaissances.md : ${projects.length} projets, ${logos.length} logos, ${exp.length} lignes de parcours, ${avis.length} avis`)
