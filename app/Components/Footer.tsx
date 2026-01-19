import { RiTelegram2Fill } from 'react-icons/ri'

export default function Footer() {
  return (
    <footer className='text-white pt-4 pb-4 px-8 py-8 mt-20 border-t flex'>
      <h6 className='select-none'>Старый учебник 2021-2025 &copy;</h6>
      <a href='https://t.me/+Htb1Y095igVlODJk' className='cursor-pointer'>
        <RiTelegram2Fill className='text-2xl mt-2 xl:ml-250 lg:ml-155 md:ml-100 sm:ml-76 ml-10 transition duration-200 xl:hover:scale-140' />
      </a>
    </footer>
  )
}
