// Functional icons only: links and controls.
const paths = {
  github: <path fill="currentColor" stroke="none" d="M12 1.8a10.2 10.2 0 0 0-3.2 19.9c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.3-.3-4.7-1.1-4.7-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a9.7 9.7 0 0 1 5.1 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7.7.7 1.1 1.6 1.1 2.7 0 3.9-2.4 4.7-4.7 5 .4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A10.2 10.2 0 0 0 12 1.8Z" />,
  linkedin: <><path d="M3 3h18v18H3z" /><path d="M7.5 10.5V17M11.5 17v-6.5M11.5 13.5c0-3.7 5-4 5 0V17" /><path fill="currentColor" stroke="none" d="M6.5 6.5h2v2h-2z" /></>,
  youtube: <><path strokeLinejoin="round" d="M2.5 5.5h19v13h-19z" /><path fill="currentColor" stroke="none" d="m10 8.8 5.4 3.2-5.4 3.2z" /></>,
  blog: <><path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19z" /><path d="m14 6.5 3.5 3.5M12 20h8.5" /></>,
  x: <path fill="currentColor" stroke="none" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />,
  download: <path d="M12 3v12M6.5 10 12 15.5 17.5 10M4 20.5h16" />,
  mail: <><path d="M2.5 5h19v14h-19z" /><path d="m3 5.5 9 7.5 9-7.5" /></>,
  file: <><path d="M5 2.5h9.5L19 7v14.5H5z" /><path d="M14 2.5V7.5h5M8.5 12h7M8.5 16h7" /></>,
  arrow: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  back: <path d="M20 12H4M10 6l-6 6 6 6" />,
  next: <path d="M4 12h16M14 6l6 6-6 6" />,
  copy: <><path d="M8.5 8.5h12v12h-12z" /><path d="M15.5 8.5v-5h-12v12h5" /></>,
  check: <path d="m4 12.5 5.5 5.5L20 7" />,
  cube: <path strokeLinejoin="round" d="M12 2.8 20 7.3v9.4l-8 4.5-8-4.5V7.3zM4 7.3l8 4.6 8-4.6M12 11.9v9.3" />,
  play: <path fill="currentColor" d="M7 4.5v15l12-7.5z" />,
  pause: <path strokeWidth="3.500" d="M8.500 5v14M15.500 5v14" />,
  sound: <><path strokeLinejoin="round" d="M4 9.500v5h3.500L12.500 19V5L7.500 9.500z" /><path d="M16 9q2.200 3 0 6M18.800 6.500q4 5.500 0 11" /></>,
  mute: <><path strokeLinejoin="round" d="M4 9.500v5h3.500L12.500 19V5L7.500 9.500z" /><path d="m16.500 9.500 5 5M21.500 9.500l-5 5" /></>,
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  )
}
