import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "담당 지역 삼촌 안내 — 일일사입·월사입 상담 | LOD",
  description: "지역 담당 사입삼촌과 1:1로 상담합니다. 일일사입과 월사입의 차이와 진행 방식을 안내합니다.",
  alternates: { canonical: "/area-guide" },
};

export default function Page() {
  return <Site page="region-guide" />;
}
