import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  layout("routes/app/layout.tsx", [
    route("app", "routes/app/index.tsx"),
    route("app/page/:pageId", "routes/app/page.tsx"),
  ]),
] satisfies RouteConfig;
