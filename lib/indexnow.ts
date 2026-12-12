// IndexNow lets Bing (and the engines it shares with: Yahoo, DuckDuckGo,
// Yandex, Seznam, Naver) learn about changed pages right away instead of
// waiting for a recrawl. The key is public by design: Bing confirms we own the
// site by fetching it from public/d741fba327fe45294c1d0931f8c02930.txt.
export const INDEXNOW_KEY = "d741fba327fe45294c1d0931f8c02930"
export const INDEXNOW_HOST = "www.doshaflow.com"
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`

const ENDPOINT = "https://api.indexnow.org/indexnow"

// Submits up to 10,000 URLs on www.doshaflow.com. Returns the HTTP status:
// 200 or 202 means accepted.
export async function submitToIndexNow(urls: string[]): Promise<number> {
  const urlList = Array.from(new Set(urls)).filter((url) =>
    url.startsWith(`https://${INDEXNOW_HOST}/`) || url === `https://${INDEXNOW_HOST}`,
  )
  if (urlList.length === 0) return 204
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: urlList.slice(0, 10_000),
    }),
    signal: AbortSignal.timeout(15_000),
  })
  return response.status
}
