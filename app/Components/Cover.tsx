import { TbBooks } from 'react-icons/tb'

export default function Cover() {
  return (
    <div className='bg-fon h-[510px] rounded-2xl mt-2 bg-no-repeat bg-cover bg-center flex items-center justify-between p-4'>
      {/* Левая книга */}
      <TbBooks className='text-8xl mt-115 mx-2.5 animate-bounce opacity-0 lg:opacity-100' />

      {/* Левый цветок */}
      <img
        src='/red.png'
        alt='red flowers'
        className='h-40 rotate-90 -mx-35 -mt-25 opacity-0 lg:opacity-100'
      />

      {/* Центральный блок */}
      <img
        src='/CY.png'
        alt='СУ'
        className='h-28 mx-50 mt-50 rotate-z-45 rotate-x-50 absolute z-10 opacity-0 lg:opacity-100'
      />

      <div className='relative flex flex-col justify-center items-center w-full'>
        <h1 className='text-4xl -mt-18 lg:-mr-90 -mr-50 absolute z-10'>Учимся</h1>
        <p className='text-3xl lg:-mr-190 -mr-70 px-2 absolute z-10'>
          по старым методикам
        </p>
        <h1 className='text-3xl lg:mt-18 lg:-mr-170 mt-28 -mr-80 px-2 absolute z-10'>
          на старых учебниках
        </h1>
      </div>

      <img
        src='/pen.png'
        alt='Cover Image'
        className='h-[500px] w-auto rotate-[65deg] -mt-10 -scale-100 mr-80 opacity-[0.85] select-none'
      />

      {/* Правый цветок */}
      <img
        src='/red.png'
        alt='red flowers'
        className='h-40 -rotate-90 -mx-35 mt-25 opacity-0 lg:opacity-100'
      />

      {/* Правая книга */}
      <TbBooks className='text-8xl mt-115 mx-2.5 animate-bounce scale-x-[-1] opacity-0 lg:opacity-100' />
    </div>
  )
}
