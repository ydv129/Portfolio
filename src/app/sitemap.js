export const dynamic = "force-static";

const BASE_URL = "https://neeraj.inovates.workers.dev";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/service",
    "/project",
    "/project/app",
    "/project/game",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route || "/"}`,
  }));
}
