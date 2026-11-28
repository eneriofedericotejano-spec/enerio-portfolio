export default function SkillIcon({ name, className = 'h-10 w-10' }) {
  switch (name) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 2.5h16l-1.5 16.5L12 21.5 5.5 19 4 2.5Z" fill="#E34F26" />
          <path
            d="M12 4v15.8l5.1-1.6L18.3 4H12Z"
            fill="#EF652A"
          />
          <path
            d="M7.8 7h8.4l-.3 2.4h-5.4l.2 2.3h4.9l-.5 5.1-3.1 1-3.1-1-.2-2.2h2.2l.1 1 1 .3 1-.3.2-1.8H8.4L7.8 7Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 2.5h16l-1.5 16.5L12 21.5 5.5 19 4 2.5Z" fill="#1572B6" />
          <path d="M12 4v15.8l5.1-1.6L18.3 4H12Z" fill="#33A9DC" />
          <path
            d="M7.8 7h8.4l-.3 2.4h-5.5l.2 2.2h5l-.5 5.2-3.1 1-3.1-1-.2-2.2h2.2l.1 1 1 .3 1-.3.2-1.9H8.8l-.2-2.2h4.9l.2-1.1H8l-.2-1.4Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path
            d="M11.6 11.4v5.3c0 1.4-.8 2.2-2.2 2.2-1 0-1.7-.5-2.1-1.2l1.4-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.8v-5.3h1.5Zm4.7 3.2c.9.4 1.5.9 1.5 2 0 1.4-1.1 2.3-2.6 2.3-1.4 0-2.3-.6-2.7-1.5l1.3-.8c.3.5.7.8 1.4.8.6 0 1-.2 1-.7 0-.5-.4-.7-1.2-1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.2 0-1.2 1-2.1 2.4-2.1 1.1 0 1.9.4 2.4 1.3l-1.3.8c-.3-.4-.6-.6-1.1-.6-.5 0-.8.3-.8.6 0 .4.3.6 1 .9l.5.2Z"
            fill="#111111"
          />
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.6"
          />
        </svg>
      )
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 5.5c-2.9 0-4.7 1.4-5.4 4.3 1.1-1.4 2.3-2 3.8-1.6.8.2 1.4.8 2 1.5 1.1 1.1 2.3 2.3 5 2.3 2.9 0 4.7-1.4 5.4-4.3-1.1 1.4-2.3 2-3.8 1.6-.8-.2-1.4-.8-2-1.5C15.9 6.7 14.7 5.5 12 5.5ZM6.6 12c-2.9 0-4.7 1.4-5.4 4.3 1.1-1.4 2.3-2 3.8-1.6.8.2 1.4.8 2 1.5 1.1 1.1 2.3 2.3 5 2.3 2.9 0 4.7-1.4 5.4-4.3-1.1 1.4-2.3 2-3.8 1.6-.8-.2-1.4-.8-2-1.5C10.5 13.2 9.3 12 6.6 12Z"
            fill="#06B6D4"
          />
        </svg>
      )
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="3" width="19" height="18" rx="4.5" fill="#7952B3" />
          <path
            d="M8.5 7.5h4.2c1.6 0 2.7.9 2.7 2.2 0 .9-.5 1.6-1.4 2 1.1.3 1.8 1.1 1.8 2.3 0 1.6-1.2 2.5-3 2.5H8.5v-9Zm2 3.7h2c.7 0 1.2-.4 1.2-1s-.5-1-1.2-1h-2v2Zm0 3.7h2.2c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1h-2.2v2.2Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'daisyui':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.7" fill="#1AD1A5" />
          <circle cx="12" cy="18.5" r="2.7" fill="#1AD1A5" />
          <circle cx="5.5" cy="12" r="2.7" fill="#38BDF8" />
          <circle cx="18.5" cy="12" r="2.7" fill="#38BDF8" />
          <circle cx="7.4" cy="7.4" r="2.4" fill="#A855F7" />
          <circle cx="16.6" cy="7.4" r="2.4" fill="#A855F7" />
          <circle cx="7.4" cy="16.6" r="2.4" fill="#F472B6" />
          <circle cx="16.6" cy="16.6" r="2.4" fill="#F472B6" />
          <circle cx="12" cy="12" r="3.4" fill="#FACC15" />
        </svg>
      )
    case 'gsap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#0AE448" fillOpacity="0.14" stroke="#10B981" strokeWidth="1.75" />
          <path
            d="M6.5 15c1.8-5 4-6.2 5.4-2.4s3.6 2.5 5.6-3.6"
            stroke="#10B981"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="8.5" r="1.5" fill="#10B981" />
        </svg>
      )
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.4" fill="#777BB4" />
          <path
            d="M6.5 14.6V9.8h2c.9 0 1.5.5 1.5 1.4s-.6 1.5-1.5 1.5H7.7v1.9H6.5Zm1.2-2.9h.7c.4 0 .6-.2.6-.6s-.2-.5-.6-.5h-.7v1.1Zm3.3 2.9V8.4h1.2v2c.3-.4.7-.6 1.2-.6.9 0 1.4.6 1.4 1.6v3.2h-1.2v-2.9c0-.5-.2-.8-.6-.8-.4 0-.7.3-.8.8v2.9H11Zm4.9 0V9.8h2c.9 0 1.5.5 1.5 1.4s-.6 1.5-1.5 1.5h-.8v1.9h-1.2Zm1.2-2.9h.7c.4 0 .6-.2.6-.6s-.2-.5-.6-.5h-.7v1.1Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.2 20.5 7.1v9.8L12 21.8l-8.5-4.9V7.1L12 2.2Z"
            fill="#339933"
          />
          <path
            d="M9.2 15.2V8.8l5.6 6.4V8.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'express':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M6.8 12h4.4c0-1.4-.9-2.4-2.2-2.4-1.3 0-2.2 1-2.2 2.4Zm0 0c0 1.4.9 2.4 2.2 2.4.8 0 1.5-.3 1.9-.9m2.3-3.7 4 4.6m0-4.6-4 4.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.8" ry="3.2" fill="#00758F" />
          <path
            d="M4.2 6.2v11.3c0 1.8 3.5 3.3 7.8 3.3s7.8-1.5 7.8-3.3V6.2"
            fill="#00758F"
            fillOpacity="0.16"
            stroke="#00758F"
            strokeWidth="1.8"
          />
          <path
            d="M4.2 11.8c0 1.8 3.5 3.2 7.8 3.2s7.8-1.4 7.8-3.2"
            stroke="#00758F"
            strokeWidth="1.8"
          />
        </svg>
      )
    case 'oracle':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="7"
            width="19"
            height="10"
            rx="5"
            stroke="#EA1B22"
            strokeWidth="3"
          />
        </svg>
      )
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.5 5.2 12.5 20c-.3.5-.9.5-1.2 0L3.5 5.2c-.3-.5.1-1.1.7-1l7.8 1.4 7.8-1.4c.6-.1 1 .5.7 1Z"
            fill="#646CFF"
            fillOpacity="0.22"
            stroke="#646CFF"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="m14.2 3.5-4.4 8.2h2.8l-.9 5.6 4.8-7.4h-2.9l.6-6.4Z"
            fill="#FFAB00"
          />
        </svg>
      )
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="m21.1 11.1-8.2-8.2a1.3 1.3 0 0 0-1.8 0L9.4 4.6l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.1a1.5 1.5 0 1 1-1.2 0V9.6a1.5 1.5 0 0 1-.8-2L8.5 5.4 2.9 11.1a1.3 1.3 0 0 0 0 1.8l8.2 8.2a1.3 1.3 0 0 0 1.8 0l8.2-8.2a1.3 1.3 0 0 0 0-1.8Z"
            fill="#F05032"
          />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      )
    case 'workbench':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#0284C7" fillOpacity="0.14" stroke="#0284C7" strokeWidth="1.7" />
          <path
            d="M14.2 6.8a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l1.9-1.9a4.4 4.4 0 0 1-5.8 5.8l-5.2 5.2a1.5 1.5 0 0 1-2.1-2.1l5.2-5.2a4.4 4.4 0 0 1 5.8-5.8l-2.8 1Z"
            fill="#0284C7"
          />
        </svg>
      )
    case 'phpmyadmin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#F97316" fillOpacity="0.14" stroke="#F97316" strokeWidth="1.8" />
          <path d="M3 9.5h18M9.5 9.5V20" stroke="#F97316" strokeWidth="1.8" />
          <circle cx="14.5" cy="14.5" r="1.5" fill="#F97316" />
        </svg>
      )
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 3c-2.9 0-2.7 1.3-2.7 1.3v1.4h2.8v.4H7.6S5.5 5.9 5.5 9.2c0 3.3 1.8 3.2 1.8 3.2h1.1v-1.6s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V4.7S15.3 3 11.9 3Zm-1.6 1.1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c2.9 0 2.7-1.3 2.7-1.3v-1.4H12v-.4h4.4s2.1.2 2.1-3.1c0-3.3-1.8-3.2-1.8-3.2h-1.1v1.6s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v2.6S8.7 21 12.1 21Zm1.6-1.1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z"
            fill="#FFD43B"
          />
        </svg>
      )
    case 'django':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="3" width="19" height="18" rx="4" fill="#092E20" />
          <path
            d="M10.5 7v8.2c-1 .2-1.9.3-2.6.3-2.2 0-3.4-1-3.4-2.8 0-1.8 1.2-2.9 3.1-2.9.4 0 .7 0 1.1.1V7h1.8Zm-1.8 4.4c-.3-.1-.5-.1-.8-.1-.9 0-1.5.5-1.5 1.4 0 .9.5 1.4 1.5 1.4.3 0 .5 0 .8-.1v-2.6Zm5.3-1.8v5.8c0 1.7-.4 2.5-1.5 3.1l-1.6-.8c.8-.5 1.3-1 1.3-2.1v-6h1.8Zm-1.8-2.6h1.8v1.7h-1.8V7Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'webpack':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
            fill="#8DD6F9"
            fillOpacity="0.25"
            stroke="#1C78C0"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4L12 6.8Z"
            fill="#1C78C0"
          />
          <path
            d="M12 2.5v4.3m8 .3-3.5 2.3M20 16.9l-3.5-2.3M12 21.5v-4.3M4 16.9l3.5-2.3M4 7.1l3.5 2.3"
            stroke="#1C78C0"
            strokeWidth="1.4"
          />
        </svg>
      )
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="7" rx="7" ry="3.2" fill="#336791" />
          <path
            d="M5 7v9.8c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V7"
            fill="#336791"
            fillOpacity="0.16"
            stroke="#336791"
            strokeWidth="1.8"
          />
          <path
            d="M15.2 14.2c1.2-.2 2.3-.7 2.8-1.4M9 12.2h.01M15 12.2h.01"
            stroke="#336791"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="m4 6.5 4.2-2.4 4.2 2.4v4.8l3.8-2.2 3.8 2.2v4.4l-7.6 4.4-8.4-4.8V6.5Z"
            stroke="#FF2D20"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="m4 6.5 4.2 2.4 4.2-2.4M8.2 8.9v9.2m4.2-6.8 3.8 2.2 3.8-2.2m-3.8 2.2v4.4"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'antigravity':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3 4.2 19.5c-.3.6.3 1.2.9.9L12 17l6.9 3.4c.6.3 1.2-.3.9-.9L12 3Z"
            fill="#4285F4"
          />
          <path
            d="M12 3v14l6.9 3.4c.6.3 1.2-.3.9-.9L12 3Z"
            fill="#34A853"
            fillOpacity="0.45"
          />
          <circle cx="12" cy="11.2" r="2.2" fill="#FFFFFF" />
        </svg>
      )
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <g stroke="#D97757" strokeWidth="2.1" strokeLinecap="round">
            <path d="M12 3v18" />
            <path d="M3 12h18" />
            <path d="m5.6 5.6 12.8 12.8" />
            <path d="m18.4 5.6-12.8 12.8" />
            <path d="m8.5 3.7 7 16.6" />
            <path d="m15.5 3.7-7 16.6" />
            <path d="m3.7 8.5 16.6 7" />
            <path d="m3.7 15.5 16.6-7" />
          </g>
          <circle cx="12" cy="12" r="2.2" fill="#D97757" />
        </svg>
      )
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.3 10.2a4.6 4.6 0 0 0-.4-3.8 4.7 4.7 0 0 0-5.1-2.2 4.6 4.6 0 0 0-3.5-1.5 4.7 4.7 0 0 0-4.5 3.2 4.6 4.6 0 0 0-3.1 2.2 4.7 4.7 0 0 0 .6 5.5 4.6 4.6 0 0 0 .4 3.8 4.7 4.7 0 0 0 5.1 2.2 4.6 4.6 0 0 0 3.5 1.5 4.7 4.7 0 0 0 4.5-3.2 4.6 4.6 0 0 0 3.1-2.2 4.7 4.7 0 0 0-.6-5.5Z"
            stroke="#10A37F"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="m9.5 10.5 2.5-1.4 2.5 1.4v3L12 15l-2.5-1.5v-3Z"
            stroke="#10A37F"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'copilot':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4.5c-4.5 0-7.5 2.6-8.2 6.7-.5.2-.8.7-.8 1.3v2c0 .8.6 1.5 1.5 1.5h1.2c1.2 1.5 3.5 2.5 6.3 2.5s5.1-1 6.3-2.5h1.2c.9 0 1.5-.7 1.5-1.5v-2c0-.6-.3-1.1-.8-1.3-.7-4.1-3.7-6.7-8.2-6.7Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <rect x="6.5" y="9.5" width="4.5" height="4.8" rx="2" fill="#6366F1" />
          <rect x="13" y="9.5" width="4.5" height="4.8" rx="2" fill="#6366F1" />
        </svg>
      )
    case 'lightbulb':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M15.1 14.3c.6-.7 1.9-2 1.9-4.3a5 5 0 1 0-10 0c0 2.3 1.3 3.6 1.9 4.3.4.5.6 1 .6 1.7h5c0-.7.2-1.2.6-1.7Z" />
        </svg>
      )
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="3.5" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" />
        </svg>
      )
    case 'message-circle':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" />
        </svg>
      )
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      )
    case 'code':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="m8 7-5 5 5 5" />
          <path d="m16 7 5 5-5 5" />
          <path d="m13.5 5-3 14" />
        </svg>
      )
    case 'refresh':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      )
  }
}
