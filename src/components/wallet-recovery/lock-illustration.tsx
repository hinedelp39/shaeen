import React from "react"

export function LockIllustration() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-16 w-16"
      >
        {/* Subtle geometric backdrop */}
        <path
          d="M14 20L26 14H48L44 28L50 38L34 54H24L18 40L14 20Z"
          fill="#EBF0FF"
        />
        <path
          d="M22 18L46 18L40 34L22 34V18Z"
          fill="#C2D1FF"
          fillOpacity="0.6"
        />
        {/* Shackle */}
        <path
          d="M24 27V21C24 16.5817 27.5817 13 32 13C36.4183 13 40 16.5817 40 21V27"
          stroke="#141619"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Lock body */}
        <rect
          x="19"
          y="26"
          width="26"
          height="21"
          rx="5"
          fill="#5A75FC"
        />
        {/* Subtle top highlight on lock body */}
        <rect
          x="19"
          y="26"
          width="26"
          height="10"
          rx="5"
          fill="#8CA3FD"
          fillOpacity="0.55"
        />
        {/* Keyhole */}
        <circle cx="32" cy="35" r="2.2" fill="#141619" />
        <path
          d="M32 36.5V40.5"
          stroke="#141619"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
