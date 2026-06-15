import { Suspense } from "react";
import { A1L2N1Simulator } from "@/components/a1L2N1/A1L2N1Simulator";

export default function A1L2N1Page() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl rounded-2xl border border-hairline bg-white p-6">Đang tải lesson simulator...</div>}>
      <A1L2N1Simulator />
    </Suspense>
  );
}
