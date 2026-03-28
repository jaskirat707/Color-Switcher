import { useRef} from 'react'
import Manycolors from './colors';

function App() {
  const divref=useRef();
  
  function handlechange(e)
  {
    divref.current.style.backgroundColor=e.target.value;
    divref.current.innerText=e.target.value.toUpperCase();
  }

  function randomcolor()
  {
    const uniqueColors=[];
    for(let i=0;i<7;i++)
    {
      do {
        var randomindex=Math.floor(Math.random()*Manycolors.length);
      }while(uniqueColors.includes(Manycolors[randomindex]));

      uniqueColors.push(Manycolors[randomindex]);
    }
    return uniqueColors;
  }

  const colors=randomcolor();

  return (
    <div className='w-screen h-screen bg-[#111] flex  flex-col  
    items-center font-serif text-[#ffffff] pt-40'>

          <h1 className='max-[720px]:text-5xl text-6xl mb-5 
          whitespace-nowrap max-[350px]:text-3xl'>🎨  Color Switcher</h1>
          <div className='max-[720px]:m-5 flex gap-4 flex-wrap mb-7'>
              {
                colors.map((color)=><button key={color} 
                onClick={handlechange}
                style={{backgroundColor:color}}
                value={color}
                className='px-4 py-2 rounded-md font-bold hover:scale-[1.1]'>
                {color}</button>)
              } 
          </div>

          <div ref={divref} style={{backgroundColor:"red"}} className={`max-[300px]:w-60 max-[300px]:h-60 w-80 h-80  flex 
          justify-center items-center font-black rounded-3xl border-2 border-b-white`}>RED</div>
    </div>
  )
}

export default App;