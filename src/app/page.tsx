import HomePage from "./[locale]/page";

export default function Home() {
  return <HomePage params={Promise.resolve({ locale: "fr" as const })} />;
}
