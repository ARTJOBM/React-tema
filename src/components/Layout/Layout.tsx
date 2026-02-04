
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import './Layout.css'

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="container">
        {children}
      </main>
      <Footer />
    </>
  )
}
