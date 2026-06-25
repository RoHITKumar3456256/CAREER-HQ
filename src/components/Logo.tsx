import React from "react";

interface AscentIconProps {
  className?: string;
}

export function AscentIcon({ className = "w-6 h-6 text-[#534AB7] dark:text-[#7F77DD]" }: AscentIconProps) {
  return (
    <svg 
      viewBox="0 0 64 64" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="3.5"/>
      <path d="M 13 41 L 24 24 L 35 36 L 49 14" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="49" cy="14" r="4.5" fill="currentColor"/>
    </svg>
  );
}

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

export default function Logo({ 
  className = "flex items-center gap-3", 
  iconClassName = "w-8 h-8 text-[#534AB7] dark:text-[#7F77DD]", 
  textClassName = "text-xl font-sans font-bold tracking-tight text-slate-900 dark:text-white" 
}: LogoProps) {
  return (
    <div className={className}>
      <AscentIcon className={iconClassName} />
      <span className={textClassName}>Career HQ</span>
    </div>
  );
}
