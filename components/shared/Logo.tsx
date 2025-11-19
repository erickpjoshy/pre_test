"use client";

export default function Logo() {
  return (
    <div
      className="h-12 w-40"
      onClick={() => {
        window.location.href = "/";
      }}
    >
      <img
        src="/assets/logo/preamblelogo.webp"
        className="h-full w-full object-contain"
        alt="Preamble Logo"
      />
    </div>
  );
}
