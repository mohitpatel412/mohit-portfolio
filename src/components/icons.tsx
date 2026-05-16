import type { ReactNode } from 'react'

export const icons = {
  experience: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Zm5-3h6a2 2 0 0 1 2 2v1H7V6a2 2 0 0 1 2-2Z" /></svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v2H3V6Zm0 5h18v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7Z" /></svg>
  ),
  skills: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 7-4-4-2 2 4 4 2-2ZM3 21l4.5-1L18 9.5 14.5 6 4 16.5 3 21Z" /></svg>
  ),
  cert: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 7v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V7l-8-4Zm-1.2 13.5-3-3 1.4-1.4 1.6 1.6 4-4 1.4 1.4-5.4 5.4Z" /></svg>
  ),
  contact: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.4 0-8 2-8 4.5V21h16v-2.5C20 16 16.4 14 12 14Z" /></svg>
  ),
  link: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a1 1 0 0 1 0-2h4a1 1 0 1 1 0 2h-4Zm-3.5 4A4.5 4.5 0 0 1 6.5 9H10a1 1 0 1 1 0 2H6.5a2.5 2.5 0 1 0 0 5H10a1 1 0 1 1 0 2H6.5Zm7.5 0a1 1 0 1 1 0-2h3.5a2.5 2.5 0 1 0 0-5H14a1 1 0 1 1 0-2h3.5a4.5 4.5 0 0 1 0 9H14Z" /></svg>
  ),
  external: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z" /></svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm8 5 8-4H4l8 4Z" /></svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 2.5 10 2a1 1 0 0 1 1.1.8l.7 3.7a1 1 0 0 1-.6 1.1l-2.1.8a13.7 13.7 0 0 0 6.5 6.5l.8-2.1a1 1 0 0 1 1.1-.6l3.7.7a1 1 0 0 1 .8 1.1l-.5 3.4A1.8 1.8 0 0 1 20 19.9C10.7 19.2 4.8 13.3 4.1 4a1.8 1.8 0 0 1 2.5-1.5Z" /></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.9 8.7H3.6V20h3.3V8.7ZM5.2 3A1.9 1.9 0 1 0 5.2 6.8 1.9 1.9 0 0 0 5.2 3ZM20.4 13.3c0-3.3-1.8-4.8-4.2-4.8-1.9 0-2.7 1-3.2 1.8V8.7H9.7V20H13v-6c0-1.6.3-3.2 2.2-3.2s1.9 1.8 1.9 3.3V20h3.3v-6.7Z" /></svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.1.1 1.8 1.2 1.8 1.2 1 .1 2.2.7 3.4.5.1-.7.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.6 6 .4.3.8 1 .8 2.1v3.1c0 .4.2.7.8.6A12 12 0 0 0 12 .5Z" /></svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 5 14h6l-1 8 9-12h-6l1-8Z" /></svg>
  ),
  box: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 6.5V17.5L12 22l9-4.5V6.5L12 2Zm0 2.2 6.6 3.3L12 10.8 5.4 7.5 12 4.2ZM5 9l6 3v7.7l-6-3V9Zm14 0v7.7l-6 3V12l6-3Z" /></svg>
  ),
  tool: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19.6 14.4 12a5.1 5.1 0 0 1-6.8-6.8l2.8 2.8 2.1-2.1L9.7 3a5.1 5.1 0 0 1 6.8 6.8l7.6 7.6a1.5 1.5 0 0 1-2.1 2.2Z" /></svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16v2H2V4h2v16Zm3-2v-6h3v6H7Zm5 0V8h3v10h-3Zm5 0v-4h3v4h-3Z" /></svg>
  ),
} as const

export type IconKey = keyof typeof icons

export const metricIconMap: Record<string, ReactNode> = {
  bolt: icons.bolt,
  box: icons.box,
  tool: icons.tool,
  chart: icons.chart,
}
