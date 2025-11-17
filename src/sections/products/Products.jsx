import React from 'react'
import Header from '../../components/Header'
import Heading from '../../components/Heading'
import Bounded from '../../components/Bounded'
import { HorizontalLine, VerticalLine } from '../../components/Line'
import clsx from 'clsx'
import { Scribble } from './Scribble'
import { FaStar } from "react-icons/fa6";
import img1 from '/thank-you-complete.png'
import img2 from '/pink-drop-complete.png'
import img3 from '/yellow-black-complete.png'
import img4 from '/onimask-complete.png'
import Button from '../../components/Button'
const pr =[
  {id:1,price:"$59.99", image:img1, name:"THANK YOU", color:'#BF092F'},
    {id:2,price:"$89.99", image:img2, name:"PINK DROP", color:'#FF0066'},
      {id:3,price:"$69.99", image:img3, name:"YELLOW & BLACK", color:'#FFD93D'},
        {id:4,price:"$99.99", image:img4, name:"ONI MASK", color:'#BF092F'}
]
function Products() {

  const VERTICAL_LINE_CLASSES =
  "absolute top-0 h-full stroke-2 text-stone-300 transition-colors group-hover:text-stone-400";

const HORIZONTAL_LINE_CLASSES =
  "-mx-8 stroke-2 text-stone-300 transition-colors group-hover:text-stone-400";

  return (
<Bounded className='bg-texture bg-brand-gray text-zinc-800'>
    <Heading className=' text-center' size='xl'>LATEST DROP</Heading>
    <p className='text-center mt-2 text-xl text-zinc-600'>Grab our freshest designs before they sell out!
</p>
<div className='sm:grid lg:grid-cols-4 sm:grid-cols-2 flex items-center justify-center flex-col'>
  {pr.map((pro)=>(
<div  className="group relative overflow-hidden w-full max-w-60 px-8 pt-4   m-9 " key={pro.id}>
            <VerticalLine className={clsx(VERTICAL_LINE_CLASSES, "left-4")} />
                  <VerticalLine className={clsx(VERTICAL_LINE_CLASSES, "right-4")} />
                        <HorizontalLine className={HORIZONTAL_LINE_CLASSES} />
      <div className="flex items-center justify-between ~text-sm/2xl">
        <span>{pro.price}</span>
        <span className="inline-flex items-center gap-1">
          <FaStar className="text-yellow-400" /> 37
        </span>
      </div>
                  <div className=' overflow-hidden '>
                          <Scribble color={pro.color} className='absolute  top-0 h-[85%] w-full left-0' />
      <img src={pro.image} className='w-[68%]  origin-top mx-auto my-6 transition-transform ease-in-out duration-500 group-hover:scale-150 '/>

      </div>
            <HorizontalLine className={HORIZONTAL_LINE_CLASSES} />

                    <h3 className="my-2 text-center font-sans leading-tight ~text-lg/xl font-extrabold">{pro.name}</h3>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden group-hover:block"><Button><span>Customize</span></Button></div>

                   




</div>
))}

</div>


</Bounded>
  )
}

export default Products
