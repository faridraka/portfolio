"use client"

import { cn } from "@/lib/utils";
import { FiLoader } from "react-icons/fi";

export default function Button({
  children,
  icon: Icon,
  iconPosition = "left",
  variant = "primary",
  loading = false,
  className,
  type = "button",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 hover:gap-4 px-2 sm:px-4 lg:px-8 py-2 lg:py-4 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ease-out active:scale-95";

  const variants = {
    primary: "bg-linear-to-r from-vivid-yellow-4 to-vivid-yellow-2 disabled:from-vivid-yellow-3 disabled:to-vivid-yellow-1 text-white",
    outline: "border border-vivid-yellow-5 text-vivid-yellow-5",
  };

  return (
    <button
      type={type}
      disabled={loading}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {loading && <FiLoader className="animate-spin size-4 lg:size-5 " />}

      {!loading && Icon && iconPosition === "left" && (
        <Icon className="size-4 lg:size-5 " />
      )}

      <span>{children}</span>

      {!loading && Icon && iconPosition === "right" && (
        <Icon className="size-4 lg:size-5 " />
      )}
    </button>
  );
}
