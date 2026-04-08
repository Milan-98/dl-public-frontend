import { data } from "@/app/data2";
import { SurfaceRenderer } from "@/registry";

export default function Home() {
  return (
    <>
      <SurfaceRenderer surface={data} />
    </>
  );
}
