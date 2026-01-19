import { RiTelegram2Fill } from 'react-icons/ri'

export default function Header() {
  return (
    <header className='flex items-center p-4 border-b border-gray-300'>
      <img src='/bukvar.png' alt='bukvar' className='h-15 mt-5 animate-pulse' />
      <h1 className='text-xl mt-4 select-none xl:ml-125 lg:ml-90 md:ml-50 sm:ml-38 ml-10 text-center'>Старый учебник</h1>
      <nav className='ml-8'>
        <ul className='select-none'>
          <li className='cursor-pointer'>
            <a href='https://t.me/+Htb1Y095igVlODJk'>
              <RiTelegram2Fill className='text-2xl mt-2 xl:ml-125 lg:ml-80 md:ml-50 sm:ml-38 ml-0 transition duration-200 xl:hover:scale-140' />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
