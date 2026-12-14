// Crée une session de paiement Stripe intégrée (embedded) pour un logo de la boutique.
// Clé secrète : variable d'environnement Netlify STRIPE_SECRET_KEY (jamais dans le code).
import Stripe from "stripe"

const SECRET = process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRETE_KEY

// Prix en centimes : [exclusif, non exclusif]. À garder identique à src/components/Logos.astro.
const LOGOS = {
    orbe: { name: "Orbe", prices: [10000, 4900] },
    "fil-dor": { name: "Le Fil d'Or", prices: [24000, 7900] },
    braise: { name: "Braise", prices: [19000, 6900] },
    aurore: { name: "Aurore", prices: [15000, 7900] },
    terra: { name: "Terra", prices: [15000, 6900] },
    lueur: { name: "Lueur", prices: [15000, 4900] },
}

export default async (req) => {
    if (req.method !== "POST") return new Response("Méthode non autorisée", { status: 405 })
    if (!SECRET) return Response.json({ error: "Paiement non configuré" }, { status: 503 })

    let body = {}
    try { body = await req.json() } catch {}
    const logo = LOGOS[body.logo]
    const exclusive = body.licence === "exclusif"
    if (!logo || !["exclusif", "non-exclusif"].includes(body.licence)) return Response.json({ error: "Logo inconnu" }, { status: 400 })

    const origin = new URL(req.url).origin
    const stripe = new Stripe(SECRET)
    try {
        const session = await stripe.checkout.sessions.create({
            ui_mode: "embedded_page",
            mode: "payment",
            locale: "fr",
            line_items: [{
                quantity: 1,
                price_data: {
                    currency: "eur",
                    unit_amount: logo.prices[exclusive ? 0 : 1],
                    product_data: { name: `Logo ${logo.name} — ${exclusive ? "exclusif" : "non exclusif"}` },
                },
            }],
            custom_fields: [
                { key: "marque", label: { type: "custom", custom: "Nom de votre marque" }, type: "text", text: { maximum_length: 40 } },
                { key: "slogan", label: { type: "custom", custom: "Slogan ou activité (facultatif)" }, type: "text", optional: true, text: { maximum_length: 60 } },
            ],
            metadata: { logo: body.logo, licence: body.licence },
            return_url: `${origin}/logos/merci?session_id={CHECKOUT_SESSION_ID}`,
        })
        return Response.json({ clientSecret: session.client_secret })
    } catch (e) {
        console.error(e)
        return Response.json({ error: `Stripe a refusé la demande (${e?.type || "erreur"} : ${e?.message || "inconnue"})` }, { status: 500 })
    }
}

export const config = { path: "/api/logo-checkout" }
