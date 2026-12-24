import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/city/$cityId")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
