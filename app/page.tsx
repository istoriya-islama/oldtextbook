import AboutTextBooks from '@/app/Components/AboutTextBooks'
import Books from '@/app/Components/Books'
import Cover from '@/app/Components/Cover'
import Header from '@/app/Components/Header'
import Lessons from '@/app/Components/Lessons'
import Footer from '@/app/Components/Footer'

export default function Home() {
  return (
    <div className='container mx-auto overflow-hidden'>
      <Header />
      <Cover />
      <AboutTextBooks />
      <Books />
      <Lessons />
      <Footer />
    </div>
  )
}
