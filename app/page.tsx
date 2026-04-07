import { data } from "@/app/data";
import { SurfaceRenderer } from "@/registry";

export default function Home() {
  return <SurfaceRenderer surface={data} />;
}
