import gsap from "gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";


export const useCounter = ({maxCount = 10}) => {
    const [counter, setcounter] = useState(5);
    const elementToAnimate = useRef<HTMLHeadingElement>(null);

    const handleClick = () => {
        setcounter(prev => Math.min(prev + 1, maxCount))
    }

    const tl = useRef(gsap.timeline());

    //El useLayouteffect se llama después del build, no antes como el useEffect.
    useLayoutEffect(() => {
       if(!elementToAnimate.current) return;

       tl.current.to(elementToAnimate.current,{y: -10, duration: 0.2, ease: 'ease.out'})
                 .to(elementToAnimate.current,{y: 0, duration: 1, ease: 'bounce.out'})
                 .pause();
       
    }, [])

    useEffect(() => {
        if(counter < maxCount) return;
    
        tl.current.play(0);
    }, [counter])
    
  return{
    counter,
    elementToAnimate,
    handleClick
  }
}
