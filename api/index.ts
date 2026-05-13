import app from "../src/app.js";

// Vercel Node.js 运行时入口
export default async function handler(req: any, res: any) {
  const url = new URL(req.url || "/", `http://${req.headers.host}`);

  const request = new Request(url, {
    method: req.method,
    headers: new Headers(Object.entries(req.headers).map(([k, v]) => [k, String(v)])),
    body: req.method !== "GET" && req.method !== "HEAD" ? JSON.stringify(req.body) : undefined,
  });

  const response = await app.fetch(request);

  res.status(response.status);
  response.headers.forEach((value: string, key: string) => res.setHeader(key, value));
  res.send(await response.text());
}

export const config = {
  runtime: "nodejs18.x",
};
