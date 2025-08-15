import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 12h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2V12z" />
      <path d="M6 12h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6v8z" />
      <path d="M12 18h-2a2 2 0 0 1-2-2V6" />
      <path d="M12 6h2a2 2 0 0 1 2 2v4" />
    </svg>
  ),
  spinner: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  ),
  whitePawn: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.63V6M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" fill="#FFF" strokeLinecap="butt" /><path d="M22.5 25h-9c0 4.5 4.5 9 9 9s9-4.5 9-9h-9z" fill="#FFF" /><path d="M13.5 34h18" strokeLinecap="butt" /><path d="M22.5 11.63V6" strokeLinecap="butt" /></g></svg>
  ),
  whiteRook: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" /><path d="M14 29.5v-13h17v13H14z" strokeLinecap="butt" /><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" /><path d="M12 36v-4h21v4H12z" /></g></svg>
  ),
  whiteKnight: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10c1.5 0 2.5 1 2.5 2.5-1 1-1.5 2-1.5 3.5 0 1.5.5 2.5 1.5 3.5-1 1-2.5 2-2.5 3.5s-1 2.5-2.5 2.5-2-1-2.5-2.5-.5-2.5-1-3.5c-.5-1-1.5-2-1.5-3.5s.5-2.5 1.5-3.5c1-1 1.5-2 1.5-3.5S20.5 10 22 10z" /><path d="M9.5 25.5A18.5 18.5 0 0 0 22 39c10 0 18.5-8.5 18.5-18.5S25 15 22 13c-2 0-3 .5-3.5 2-1 1-1.5 2.5-1.5 3.5s1 2.5 2.5 3.5c1 0 1.5 1.5 1.5 2s-.5 2-1.5 2c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5" strokeLinecap="butt" /><path d="M9.5 25.5a18.5 18.5 0 0 0 23 0" strokeLinecap="butt" /><path d="M11.5 30c3.5 2.5 7.5 4.5 11 4.5 3.5 0 7.5-2 11-4.5" /><path d="M22.5 39v-4" /></g></svg>
  ),
  whiteBishop: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 36h27v-2H9v2zM15 34h15v-2.5H15V34zM18 31.5h9v-2h-9v2z" /><path d="M22.5 8c1.5 0 3 1.5 3 3s-1.5 3-3 3-3-1.5-3-3 1.5-3 3-3z" /><path d="M22.5 29.5c6.5 0 11.5-5.5 11.5-12.5S28 8 22.5 8s-11.5 3.5-11.5 10.5 5 11 11.5 11z" /></g></svg>
  ),
  whiteQueen: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" /><path d="M8 12s2 1.5 4.5 0 1.5-3 3.5-3 5.5 3.5 6.5 3.5 4.5-3.5 6.5-3.5 2.5 3 3.5 3 2.5-1.5 4.5 0c-1.5 2-4.5 5.5-4.5 5.5s-1-3-3-2.5c-2 .5-2.5 3-2.5 3s-1.5-2.5-4-2.5-4 2.5-4 2.5-1-2.5-2.5-3c-2-.5-3 2.5-3 2.5s-3-3.5-4.5-5.5z" strokeLinecap="butt" /><path d="M9 26c8.5-1.5 18.5-1.5 27 0l-2.5 6.5s-2.5-1-4.5-1-3.5 1.5-3.5 1.5-2-1.5-5-1.5-5 1.5-5 1.5-1.5-1.5-3.5-1.5-4.5 1-4.5 1L9 26z" /><path d="M9 38h27v-2H9v2zM11.5 30c3.5-1 6.5-1 11 0 4.5 1 7.5 1 11 0" /></g></svg>
  ),
  whiteKing: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.5V6M20 8h5" /><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" strokeLinecap="butt" /><path d="M22.5 25h-9c0 4.5 4.5 9 9 9s9-4.5 9-9h-9z" /><path d="M13.5 34h18" strokeLinecap="butt" /><path d="M22.5 11.5V6M20 8h5" strokeLinecap="butt" /></g></svg>
  ),
  blackPawn: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#3A3A3A" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.63V6M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" strokeLinecap="butt" /><path d="M22.5 25h-9c0 4.5 4.5 9 9 9s9-4.5 9-9h-9z" /><path d="M13.5 34h18" strokeLinecap="butt" /><path d="M22.5 11.63V6" strokeLinecap="butt" /></g></svg>
  ),
  blackRook: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#3A3A3A" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" /><path d="M14 29.5v-13h17v13H14z" strokeLinecap="butt" /><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" /><path d="M12 36v-4h21v4H12z" /></g></svg>
  ),
  blackKnight: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#3A3A3A" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10c1.5 0 2.5 1 2.5 2.5-1 1-1.5 2-1.5 3.5 0 1.5.5 2.5 1.5 3.5-1 1-2.5 2-2.5 3.5s-1 2.5-2.5 2.5-2-1-2.5-2.5-.5-2.5-1-3.5c-.5-1-1.5-2-1.5-3.5s.5-2.5 1.5-3.5c1-1 1.5-2 1.5-3.5S20.5 10 22 10z" /><path d="M9.5 25.5A18.5 18.5 0 0 0 22 39c10 0 18.5-8.5 18.5-18.5S25 15 22 13c-2 0-3 .5-3.5 2-1 1-1.5 2.5-1.5 3.5s1 2.5 2.5 3.5c1 0 1.5 1.5 1.5 2s-.5 2-1.5 2c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5" strokeLinecap="butt" /><path d="M9.5 25.5a18.5 18.5 0 0 0 23 0" strokeLinecap="butt" /><path d="M11.5 30c3.5 2.5 7.5 4.5 11 4.5 3.5 0 7.5-2 11-4.5" /><path d="M22.5 39v-4" /></g></svg>
  ),
  blackBishop: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#3A3A3A" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 36h27v-2H9v2zM15 34h15v-2.5H15V34zM18 31.5h9v-2h-9v2z" /><path d="M22.5 8c1.5 0 3 1.5 3 3s-1.5 3-3 3-3-1.5-3-3 1.5-3 3-3z" /><path d="M22.5 29.5c6.5 0 11.5-5.5 11.5-12.5S28 8 22.5 8s-11.5 3.5-11.5 10.5 5 11 11.5 11z" /></g></svg>
  ),
  blackQueen: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#3A3A3A" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" /><path d="M8 12s2 1.5 4.5 0 1.5-3 3.5-3 5.5 3.5 6.5 3.5 4.5-3.5 6.5-3.5 2.5 3 3.5 3 2.5-1.5 4.5 0c-1.5 2-4.5 5.5-4.5 5.5s-1-3-3-2.5c-2 .5-2.5 3-2.5 3s-1.5-2.5-4-2.5-4 2.5-4 2.5-1-2.5-2.5-3c-2-.5-3 2.5-3 2.5s-3-3.5-4.5-5.5z" strokeLinecap="butt" /><path d="M9 26c8.5-1.5 18.5-1.5 27 0l-2.5 6.5s-2.5-1-4.5-1-3.5 1.5-3.5 1.5-2-1.5-5-1.5-5 1.5-5 1.5-1.5-1.5-3.5-1.5-4.5 1-4.5 1L9 26z" /><path d="M9 38h27v-2H9v2zM11.5 30c3.5-1 6.5-1 11 0 4.5 1 7.5 1 11 0" /></g></svg>
  ),
  blackKing: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 45 45" {...props}><g fill="#3A3A3A" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.5V6M20 8h5" /><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" strokeLinecap="butt" /><path d="M22.5 25h-9c0 4.5 4.5 9 9 9s9-4.5 9-9h-9z" /><path d="M13.5 34h18" strokeLinecap="butt" /><path d="M22.5 11.5V6M20 8h5" strokeLinecap="butt" /></g></svg>
  ),
};
