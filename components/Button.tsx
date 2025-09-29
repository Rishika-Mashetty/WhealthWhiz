"use client";

import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
};

export default function Button({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-gray-300 text-black py-2 w-64 rounded h-28 hover:bg-gray-400"
    >
      {children}
    </button>
  );
}
