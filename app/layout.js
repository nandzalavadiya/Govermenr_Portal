import './globals.css';
export const metadata = { title: 'DailyRank', description: 'One Quiz Every Day.' };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
