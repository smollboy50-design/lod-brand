import type { Metadata } from "next";
import Site from "../site";

export const metadata: Metadata = {
  title: "동대문 사입 진행 안내 — 주문·픽업·검수·배송 | LOD",
  description: "주문 전달, 야간 픽업, 분류와 검수, 배송과 정산까지 동대문 사입이 진행되는 순서를 안내합니다.",
  alternates: { canonical: "/process" },
};

export default function Page() {
  return <Site page="service-guide" />;
}
