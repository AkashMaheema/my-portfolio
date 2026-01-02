import React from "react";

type SectionTitleProps = {
  id?: string;
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  id,
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <header id={id} className="mb-8">
      <div className="accent-bar mb-3" aria-hidden="true" />
      <h2 className="text-3xl font-bold tracking-tight bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 text-base text-slate-400">{subtitle}</p>
      ) : null}
    </header>
  );
}
