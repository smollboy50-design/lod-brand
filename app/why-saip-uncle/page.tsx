import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "사입삼촌이 필요한 이유 | 동대문사입 LOD",
  description: "동대문 새벽시장에 직접 나갈 때 드는 비용과 시간, 사입삼촌에게 맡겼을 때 달라지는 점을 정리했습니다.",
  alternates: { canonical: "/why-saip-uncle" },
};

export default function Page() {
  return <Site page="why-uncle" />;
}
