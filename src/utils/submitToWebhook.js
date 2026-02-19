export async function submitToWebhook(data) {
    const WEBHOOK_URL = "https://n8n.slapandticket.xyz/webhook/fa1bea0b-d4ac-4ecc-821e-254d8970b081";

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            return { success: true };
        } else {
            console.error("Webhook error:", response.statusText);
            return { success: false, error: response.statusText };
        }
    } catch (error) {
        console.error("Network error:", error);
        return { success: false, error: error.message };
    }
}
