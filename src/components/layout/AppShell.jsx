import Navbar from '../Navbar'
import Marquee from '../Marquee'
import Footer from '../Footer'
import FloatingActions from './FloatingActions'

export default function AppShell({ children }) {
  return (
    <>
      <Navbar />
      <Marquee />
      <main>{children}</main>
      <Footer />
      <FloatingActions />
    </>
  )
}
