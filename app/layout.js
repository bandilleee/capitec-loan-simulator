import { Inter } from 'next/font/google';
import "./globals.css";
import { SimulatorProvider } from "../context/SimulatorContext.jsx";
import { PageTransition } from "../components/layout/PageTransition.jsx";
import { RulesLoader } from "../components/layout/RulesLoader.jsx";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'Qualify — Loan Eligibility Simulator',
  description:
    'Find out if you qualify for a personal loan in minutes. Based on real NCA affordability guidelines. No credit check, no commitment.',
  keywords: 'loan eligibility, personal loan, NCA, affordability, South Africa, Capitec',
  authors: [{ name: 'Bandile' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Qualify — Loan Eligibility Simulator',
    description: 'Find out if you qualify for a personal loan in minutes.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <SimulatorProvider>
          <RulesLoader />
          <PageTransition>
            {children}
          </PageTransition>
        </SimulatorProvider>
      </body>
    </html>
  );
}
