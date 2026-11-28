import assets from "./assets.json";

export function PageStyles({ page }: { page: string }) {
  const stylesheets = assets[page as keyof typeof assets] ?? [];

  return (
    <>
      {stylesheets.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
    </>
  );
}
