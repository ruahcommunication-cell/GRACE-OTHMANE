// Vérifie le paiement auprès de Stripe puis renvoie le lien du kit acheté.
// Liens privés : variables d'environnement Netlify KIT_CANVA_LINK et KIT_FIGMA_LINK.
import Stripe from "stripe"

// Accepte aussi l'orthographe « STRIPE_SECRETE_KEY » utilisée sur Netlify.
const SECRET = process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRETE_KEY

const LINKS = { canva: "KIT_CANVA_LINK", figma: "KIT_FIGMA_LINK" }

export default async (req) => {
    const id = new URL(req.url).searchParams.get("session_id") || ""
    if (!SECRET || !/^cs_[A-Za-z0-9_]+$/.test(id)) return Response.json({ status: "invalid" }, { status: 400 })
    const stripe = new Stripe(SECRET)
    try {
        const s = await stripe.checkout.sessions.retrieve(id)
        if (s.status !== "complete" || s.payment_status !== "paid") return Response.json({ status: s.status })
        const product = s.metadata?.product
        return Response.json({
            status: "complete",
            product,
            email: s.customer_details?.email ?? null,
            // Canva : sans lien de modèle (réservé à Canva Pro), on livre le fichier à importer dans Canva.
            link: process.env[LINKS[product]] || (product === "canva" ? `/api/kit-download?session_id=${id}` : null),
            download: product === "canva" && !process.env[LINKS[product]],
        })
    } catch (e) {
        console.error(e)
        return Response.json({ status: "invalid" }, { status: 404 })
    }
}

export const config = { path: "/api/kit-access" }
