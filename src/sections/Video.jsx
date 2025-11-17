import React, { useEffect, useState,useRef } from 'react'
import Bounded from '../components/Bounded'
import videocover from '/image-texture.png'
import clsx from 'clsx'
function Video() {
    const youTubeID='44I29krtxaw'
    const [isInView, setIsInView] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const currentContainerRef = containerRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          console.log("is")
        }
      },
      { threshold: 0, rootMargin: "1500px" }
    );

    if (currentContainerRef) {
      observer.observe(currentContainerRef);
    }

    return () => {
      if (currentContainerRef) {
        observer.unobserve(currentContainerRef);
      }
    };
  });

const MASK_CLASSES =
  "[mask-image:url(/video-mask.png)] [mask-mode:alpha] [mask-position:center_center] [mask-repeat:no-repeat] [mask-size:100%_auto] ";
  return (
    <Bounded className='bg-texture bg-zinc-900  '>
        <div className='relative aspect-video '>
          <div
          className={clsx(
            MASK_CLASSES,
            "bg-brand-lime absolute inset-0 ~translate-x-2/3 ~translate-y-2/3"
          )}
        />
        <div
          className={clsx(
            MASK_CLASSES,
            "bg-white absolute inset-0 ~translate-x-1/3 ~translate-y-1/2"
          )}
        />
        <div
          className={clsx(
            MASK_CLASSES,
            "bg-white absolute inset-0 ~translate-x-1/2 ~-translate-y-1/3"
          )}
        />
        <div className='relative h-full insert-0 '>
          <div className={clsx('h-full w-full relative ' ,MASK_CLASSES)} ref={containerRef}>

              {isInView && (
                                <iframe
          src={`https://www.youtube-nocookie.com/embed/${youTubeID}?autoplay=1&mute=1&loop=1&playlist=${youTubeID}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="pointer-events-none h-full w-full border-0  "
        />
)}


        <img src={videocover} className=' pointer-events-none object-cover opacity-50 absolute inset-0'/>

          </div>


        </div>

          

        </div>
      
    </Bounded>
  )
}

export default Video
