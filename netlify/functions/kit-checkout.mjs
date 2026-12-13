// Crée une session de paiement Stripe intégrée (embedded) pour le Kit Identité Visuelle.
// Clé secrète : variable d'environnement Netlify STRIPE_SECRET_KEY (jamais dans le code).
import Stripe from "stripe"

// Accepte aussi l'orthographe « STRIPE_SECRETE_KEY » utilisée sur Netlify.
const SECRET = process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRETE_KEY

const PRODUCTS = {
    canva: { name: "Kit Identité Visuelle — version Canva", amount: 1900 },
    figma: { name: "Kit Identité Visuelle — version Figma", amount: 2900 },
}

export default async (req) => {
    if (req.method !== "POST") return new Response("Méthode non autorisée", { status: 405 })
    if (!SECRET) return Response.json({ error: "Paiement non configuré" }, { status: 503 })

    let body = {}
    try { body = await req.json() } catch {}
    const product = PRODUCTS[body.product]
    if (!product) return Response.json({ error: "Produit inconnu" }, { status: 400 })

    const origin = new URL(req.url).origin
    const stripe = new Stripe(SECRET)
    try {
        const session = await stripe.checkout.sessions.create({
            ui_mode: "embedded_page",
            mode: "payment",
            locale: "fr",
            line_items: [{ quantity: 1, price_data: { currency: "eur", unit_amount: product.amount, product_data: { name: product.name } } }],
            metadata: { product: body.product },
            return_url: `${origin}/kit/merci?session_id={CHECKOUT_SESSION_ID}`,
        })
        return Response.json({ clientSecret: session.client_secret })
    } catch (e) {
        console.error(e)
        return Response.json({ error: `Stripe a refusé la demande (${e?.type || "erreur"} : ${e?.message || "inconnue"})` }, { status: 500 })
    }
}

export const config = { path: "/api/kit-checkout" }
