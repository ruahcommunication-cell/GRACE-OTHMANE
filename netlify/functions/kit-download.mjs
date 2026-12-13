// Livre le fichier du kit Canva, uniquement si le paiement Stripe est confirmé pour la version Canva.
import Stripe from "stripe"
import kitCanva from "../lib/kit-canva.mjs"

// Accepte aussi l'orthographe « STRIPE_SECRETE_KEY » utilisée sur Netlify.
const SECRET = process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRETE_KEY

export default async (req) => {
    const id = new URL(req.url).searchParams.get("session_id") || ""
    if (!SECRET || !/^cs_[A-Za-z0-9_]+$/.test(id)) return new Response("Lien invalide", { status: 400 })
    try {
        const s = await new Stripe(SECRET).checkout.sessions.retrieve(id)
        if (s.status !== "complete" || s.payment_status !== "paid") return new Response("Paiement non confirmé", { status: 402 })
        if (s.metadata?.product !== "canva") return new Response("Ce lien ne correspond pas à la version Canva", { status: 403 })
    } catch (e) {
        console.error(e)
        return new Response("Lien invalide", { status: 404 })
    }
    return new Response(Buffer.from(kitCanva, "base64"), {
        headers: {
            "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
            "Content-Disposition": 'attachment; filename="Kit Identite Visuelle - Canva.pptx"',
            "Cache-Control": "private, no-store",
        },
    })
}

export const config = { path: "/api/kit-download" }
