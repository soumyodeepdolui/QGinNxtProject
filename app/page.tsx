import { PageRuntime } from "./converted/runtime";
import { PageStyles } from "./converted/page-styles";

export default function HomePage() {
  return (
    <>
      <PageStyles page="index" />
      <PageRuntime page="index" />
    </>
  );
}
