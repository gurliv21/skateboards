import React from 'react'
import clsx from "clsx";

function Heading({
    as:Comp='h1',
    className,
    children,
    size="lg",

}) {
  return (
<Comp
    className={clsx(
      "font-sans uppercase",
      size === "xl" && "~text-4xl/8xl",
      size === "lg" && "~text-7xl/8xl",
      size === "md" && "~text-3xl/5xl",
      size === "sm" && "~text-2xl/4xl",
      size === "xs" && "~text-lg/xl",
      className
    )}
  >
    {children}
  </Comp>
)}

export default Heading
