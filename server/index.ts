import index from "../src/index.html";
import * as db from "./db";

const PORT = Number(process.env.PORT) || 3000;

const json = (data: unknown, init?: ResponseInit): Response =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });

function listEndpoint<T>(
  list: () => T[],
  replace: (next: T[]) => void,
): { GET: () => Response; PUT: (req: Request) => Promise<Response> } {
  return {
    GET: () => json(list()),
    PUT: async (req) => {
      let body: unknown;
      try {
        body = await req.json();
      } catch {
        return json({ error: "invalid JSON" }, { status: 400 });
      }
      if (!Array.isArray(body)) {
        return json({ error: "expected array" }, { status: 400 });
      }
      replace(body as T[]);
      return json({ ok: true });
    },
  };
}

const server = Bun.serve({
  port: PORT,
  development: process.env.NODE_ENV !== "production",
  routes: {
    "/": index,
    "/api/accounts": listEndpoint(db.listAccounts, db.replaceAccounts),
    "/api/categories": listEndpoint(db.listCategories, db.replaceCategories),
    "/api/daily-menus": listEndpoint(db.listDailyMenus, db.replaceDailyMenus),
    "/api/footage": listEndpoint(db.listFootage, db.replaceFootage),
    "/api/content": listEndpoint(db.listContent, db.replaceContent),
    "/api/calendar": listEndpoint(db.listCalendar, db.replaceCalendar),
  },
});

console.log(`SRC sosmed-management — http://localhost:${server.port}`);
