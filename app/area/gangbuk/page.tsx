import type { Metadata } from "next";
import Site from "../../site";

export const metadata: Metadata = {
  title: "강북·도봉·노원·중랑 동대문 사입삼촌 | LOD",
  description: "강북·도봉·노원·중랑 지역 쇼핑몰·옷가게 사장님을 위한 동대문 사입 담당 삼촌 안내와 카카오톡 상담입니다.",
  alternates: { canonical: "/area/gangbuk" },
};

export default function Page() {
  return <Site page="agent" area="SN" />;
}
