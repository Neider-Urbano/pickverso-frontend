"use client";

// Core
import { FC } from "react";
import Link from "next/link";

interface CompanyLogoProps {
  logoClassName?: string;
  textClassName?: string;
}

const CompanyLogo: FC<CompanyLogoProps> = ({
  logoClassName = "32",
  textClassName = "text-2xl",
}) => {
  return (
    <Link href="/" className="inline-flex items-center gap-2">
      <svg
        width={logoClassName}
        height={logoClassName}
        viewBox="0 0 28 28"
        className="text-accent"
      >
        <polygon
          points="14,2 17,10 26,10 19,15.5 21.5,24 14,19 6.5,24 9,15.5 2,10 11,10"
          fill="currentColor"
        />
      </svg>
      <span className={`${textClassName} font-bold tracking-tight text-text`}>
        Pick<span className="text-accent">Verso</span>
      </span>
    </Link>
  );
};

export default CompanyLogo;
