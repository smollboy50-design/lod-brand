import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "동대문 사입 자주 묻는 질문 — 준비물·상가·용어 | LOD",
  description: "첫 동대문 사입 준비물, 밤시장과 낮시장 차이, 상가별 특징, 도매 용어, 장끼 확인까지 사입 현장의 질문과 답입니다.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return <Site page="faq" />;
}
