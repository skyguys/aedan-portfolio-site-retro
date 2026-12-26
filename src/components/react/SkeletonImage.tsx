
import { useEffect, useState, type ComponentPropsWithoutRef } from 'react';

interface SkeletonImageProps extends ComponentPropsWithoutRef<'img'> {
  className?: string;
}

const frame1 = " | \n--- ---\n | "
const frame2 = "\\ /\n   \n/ \\"

// const frames = [
//   `
//   ███


//   `,
//   `
//    ██
//     █

//   `,
//   `
//     █
//     █
//     █
//   `,
//   `

//     █
//    ██
//   `
// ];

// const frames = [1, 2, 3, 4]


export default function SkeletonImage({className = "", ...rest}: SkeletonImageProps) {

  const barWidth = 6;
  const frames = 20;

  const [frame, setFrame] = useState<number>(0);
  const [currentFrame, setCurrentFrame] = useState<string>(" ".repeat(frames));

  useEffect(() => {
    const interval = setInterval(() => {
      // Use a functional update to avoid stale state
      let temp = frame + 1;
      if (temp == frames){
        temp = 0
      }
      setFrame((current) => {
        if (current === frames-1){
          generateFrame(0);
          return 0;
        }
        generateFrame(current+1);
        return current+1;
      });
    }, 150); // Runs every 1000ms (1 second)

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  // yeah this is pretty inefficient but i dont wanna hard-code this anim
  function generateFrame(frame){
    let animFrame = [];
    for (let i = 0; i < frames - barWidth; i++){
      animFrame[i] = " ";
    }
    console.log(frame);
    for (let i = Math.max(0, frame-barWidth); i < Math.min(frame, frames - barWidth); i++){
      animFrame[i] = "█";
    }
    setCurrentFrame(animFrame.join(""));
  }


  return (
    <>
      <img
        className={className}
        {...rest}
      >
      </img>
      <div className="text-yellow whitespace-pre-wrap w-full h-full flex flex-col gap-2 justify-center items-center">
        <p>Loading Image...</p>
        <p>{currentFrame}</p>
      </div>
    </>
  )
}