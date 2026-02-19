
export const prerender = false; // Add this line to force server-side rendering

export async function POST({ request }) {
    const data = await request.json();
    const WEBHOOK_URL = "https://n8n.slapandticket.xyz/webhook/fa1bea0b-d4ac-4ecc-821e-254d8970b081";

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        // Return the response from n8n to the client
        return new Response(JSON.stringify({ success: response.ok }), {
            status: response.status,
            headers: {
                "Content-Type": "application/json",
            },
        });

    } catch (error) {
        return new Response(JSON.stringify({ success: false, error: error.message }), {
            status: 500,
            headers: {
                "Content-Type": "application/json",
            },
        });
    }
}    
