import type { BookType } from '@/app/types/book.type'

export default function Book({
  image,
  title,
  author,
  year,
  des,
  nameButtom,
}: BookType) {
  return (
    <div className='bg-gray-600/50 backdrop-blur-3xl p-2.5 border rounded-4xl flex flex-col gap-2 items-center justify-center lg:w-90 shadow-xl shadow-red-900'>
      <img src={`${image}`} alt={`${title}`} className='h-100 rounded-2xl' />
      <h1 className='text-2xl'>{title}</h1>
      <h3 className='text-lg'>{author}</h3>
      <h4 className='text-md'>{year}</h4>
      <p className='text-xl text-center'>{des}</p>
      <button className='cursor-pointer text-xl border-2 border-red-600/50 bg-gray-800/60 backdrop-blur-3xl pt-2 pb-2 px-4 py-4 rounded-4xl'>
        {nameButtom}
      </button>
    </div>
  )
}
