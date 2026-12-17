import React from "react";
import Image from "next/image";
export default function Navbar() {
  return (
    <div className="flex justify-between py-2 border-primary/50 border-b">
      <div className="flex gap-3 items-center pl-3">
        <Image src="/icon.svg" alt="icon" width={34} height={34} />
        <span className="text-2xl font-semibold">
          Folio<span className="text-primary">Weave</span>
        </span>
      </div>
      <div></div>
    </div>
  );
}
