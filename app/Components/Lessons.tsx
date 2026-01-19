export default function Lessons() {
  return (
    <div className='flex flex-col items-center justify-center mt-2 p-4 bg-gray-700/25 backdrop-blur-3xl shadow-xl shadow-red-600 rounded-2xl mx-4 my-4'>
      <h1 className='text-2xl'>Записаться на курс</h1>
      <div className='grid grid-cols-2 gap-4 mt-4 mb-4'> 
        <p className='text-xl'>Здесь представлены все курсы, упомянутые выше.</p>
        <p className='text-xl'>Чтобы записаться на курс, заполните анкету ниже.</p>
      </div>
      <a href='https://t.me/c/1228482505/2295' className='cursor-pointer mb-4 px-4 pt-2 pb-2 py-4 bg-red-600/50 xl:hover:bg-gray-800/50 xl:hover:scale-120 text-white text-xl rounded-lg shadow-lg shadow-red-600 transition duration-300'>
        Заполнить анкету
      </a>
    </div>
  )
}
