export async function unsubscribe(endpoint: string | undefined, userId: string, signature: string) {
  if (!endpoint) return "error";
  try {
    const url = new URL(endpoint);
    url.search = new URLSearchParams({ u: userId, s: signature }).toString();
    const response = await fetch(url, {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      signal: AbortSignal.timeout(8000)
    });
    if (response.status === 400) return "invalid";
    return response.ok && (await response.json())?.unsubscribed === true ? "success" : "error";
  } catch {
    return "error";
  }
}
