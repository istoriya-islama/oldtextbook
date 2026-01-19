import { GiBookshelf } from 'react-icons/gi'

export default function AboutTextBooks() {
  return (
    <div className='border border-white m-4 p-4 rounded-3xl bg-black/60  backdrop-blur-3xl shadow-lg shadow-red-800'>
      <div className='flex text-3xl items-center justify-between'>
        <GiBookshelf className='scale-x-[-1]' />
        <h1 className='text-3xl text-center'>О нас</h1>
        <GiBookshelf />
      </div>
      <div>
        <span className='text-2xl' style={{ WebkitTextStroke: '0.5px gray' }}>
          <q>Старый учебник</q>: Ваше путешествие в прошлое за проверенными
          временем знаниями. Мы открываем пыльные страницы старых учебников и
          осваиваем предметы по классическим, фундаментальным методикам.
          Погрузитесь в ностальгию и убедитесь: иногда самое лучшее уже было
          написано.
        </span>
      </div>
    </div>
  )
}
