
export const prerender = false; // Add this line to force server-side rendering

export async function POST({ request }) {
    const data = await request.json();
    const WEBHOOK_URL = import.meta.env.WEBHOOK_URL;

    if (!WEBHOOK_URL) {
        return new Response(JSON.stringify({ success: false, error: "WEBHOOK_URL no configurada" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }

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
