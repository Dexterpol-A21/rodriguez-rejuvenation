export async function submitToWebhook(data) {
    // Apuntamos a nuestra propia API interna (Astro en Cloudflare)
    const API_URL = "/api/submit";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            return { success: true };
        } else {
            console.error("API error:", response.statusText);
            return { success: false, error: response.statusText };
        }
    } catch (error) {
        console.error("Network error:", error);
        return { success: false, error: error.message };
    }
}
