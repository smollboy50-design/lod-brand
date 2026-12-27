import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "사입삼촌이란? 동대문 사입삼촌이 하는 일 | LOD",
  description: "동대문 새벽시장과 쇼핑몰·옷가게를 잇는 사입삼촌이 어떤 일을 하는지, 단순한 심부름과 무엇이 다른지 설명합니다.",
  alternates: { canonical: "/saip-uncle" },
};

export default function Page() {
  return <Site page="saip-uncle" />;
}
