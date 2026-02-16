"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTES: Record<string, React.ComponentType> = {
  "/components/navbar": dynamic(() => import("@/app/components/navbar/page")),
  "/components/sidebar": dynamic(() => import("@/app/components/sidebar/page")),
  "/components/hovercard": dynamic(() => import("@/app/components/hovercard/page")),
  "/components/invitecard": dynamic(() => import("@/app/components/invitecard/page")),
  "/components/cursormask": dynamic(() => import("@/app/components/cursormask/page")),
  "/components/cursorspotlight": dynamic(() =>
    import("@/app/components/cursorspotlight/page")
  ),
};

function HomeContent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-zinc-50 font-sans text-zinc-700 dark:bg-black dark:text-zinc-300">
      <h1 className="text-2xl font-medium tracking-tight text-zinc-900 dark:text-white">
        UI-labs
      </h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        A place where I create and post UI components.
      </p>
      <Link
        href="https://rithwiksagar.dev/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 text-sm text-zinc-600 underline decoration-zinc-300 underline-offset-2 transition hover:text-zinc-900 hover:decoration-zinc-500 dark:text-zinc-400 dark:decoration-zinc-600 dark:hover:text-white dark:hover:decoration-zinc-400"
      >
        @rithwik
      </Link>
    </div>
  );
}

export default function AppRouter() {
  const pathname = usePathname();
  const Component = pathname ? ROUTES[pathname] : null;

  if (Component) {
    return <Component />;
  }

  return <HomeContent />;
}
