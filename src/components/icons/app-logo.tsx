import * as React from "react"
import { SVGProps } from "react"

export const AppLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2 15h20" />
    <path d="M4 15v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" />
    <path d="M8 15v-2a2 2 0 1 1 4 0v2" />
    <path d="M12 15v-2a2 2 0 1 1 4 0v2" />
    <path d="m6 8-1.5 1.5" />
    <path d="m18 8 1.5 1.5" />
    <path d="M12 3v5" />
    <path d="M10 21h4" />
    <path d="M12 15v6" />
  </svg>
)
