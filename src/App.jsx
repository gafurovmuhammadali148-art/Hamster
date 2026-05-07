// import { useState } from 'react'
// import './App.css'
// import coin from './assets/coin.png'
// import img1 from './assets/1.png'
// import img2 from './assets/2.png'
// import img3 from './assets/3.png'
// import hamster from './assets/hamster.png'

// function App() {
//   const [show, setShow] = useState(false)
//   const [count, setCount] = useState(0)
//   const [textt, setTextt] = useState(false)

//   return (
//     <div className='body'>

//       <div className="container">

//         <h3 className='text'>Hamster Kombat</h3>

//         <div className="list">

//           {show && (

//             <div className="modal">

//               <p onClick={() => setshow(false)}>x</p>

//               <div className="lvl">
//                 <img src={img1} alt="" />
//               </div>

//               <div className="lvl2">
//                 <img src={img2} alt="" />
//               </div>

//               <div className="lvl3">
//                 <img src={img3} alt="" />
//               </div>

//             </div>

//           )}

//           <div onClick={() => setshow(true)} className="card">
//             <img src={coin} alt="" /> <p>+12</p>
//           </div>

//           <div className="card2">
//             <p className='p1'>Coins to level up</p>
//             <p className='p2'>10 M</p>
//           </div>

//           <div className="card3">
//             <h6>Profit per hour</h6>
//             <div className="img_p">
//               <img src={coin} alt="" /> <p>+636</p>
//             </div>
//           </div>

//         </div>


//       </div>

//       <div className="container">
//         <h1 className='number1'>{count}</h1>

//         <img className='hamster'
//           src={hamster}
//           alt=""
//           onClick={() => {

//             () => setCount(count + 1),
//               () => setTextt(true),
//               setTimeout(() => {
//                 () => setTextt(false)
//               }, 1000);
//           }
//           }
//         />

//         <h1 className={textt ? 'first' : 'second'}>+1</h1>

//       </div>

//     </div>
//   )
// }

// export default App
import { useState } from 'react'
import './App.css'
import coin from './assets/coin.png'
import img1 from './assets/1.png'
import img2 from './assets/2.png'
import img3 from './assets/3.png'
import hamster from './assets/hamster.png'
import footer from './assets/footer.png'
import img4 from './assets/4.png'
import img5 from './assets/5.png'
import img6 from './assets/6.png'
import img7 from './assets/7.png'




function App() {
  const [show, setShow] = useState(false)
  const [count, setCount] = useState(0)
  const [textt, setTextt] = useState(false)
  const [shov, setShov] = useState(false)

  // Klik funksiyasini alohida yozish osonroq
  const handleHamsterClick = () => {
    setCount(count + 1);
    setTextt(true);
    setTimeout(() => {
      setTextt(false);
    }, 1000);
  };

  return (
    <div className='body'>
      <div className="container">
        <h3 className='text'>Hamster Kombat</h3>

        <div className="list">
          {show && (
            <div className="modal">
              {/* setshow emas, setShow bo'lishi kerak */}
              <p className="close-btn" onClick={() => setShow(false)}>x</p>

              <div className="lvl-list">
                <div className="lvl"><img 
                onClick={() => setCount(count +1000)}
                src={img1} alt="" /></div>

                <div className="lvl2"><img
                onClick={() => setCount(count -1000)}
                src={img2} alt="" /></div>
                
                <div className="lvl3"><img
                    onClick={() => setCount(count +6000)}
                src={img3} alt="" /></div>
              </div>
            </div>
          )}

          <div onClick={() => setShow(true)} className="card">
            <img src={coin} alt="" /> <p>+12</p>
          </div>

          <div className="card2">
            <p className='p1'>Coins to level up</p>
            <p className='p2'>10 M</p>
          </div>

          <div className="card3">
            <h6>Profit per hour</h6>
            <div className="img_p">
              <img src={coin} alt="" /> <p>+636</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container game-area">
        <h1 className='number1'>{count}</h1>

        <div className="hamster-wrapper">
          <img
            className='hamster'
            src={hamster}
            alt="hamster"
            onClick={handleHamsterClick}
          />
          {/* +1 chiqishi uchun */}
          <h1 className={textt ? 'first' : 'second'}>+1</h1>
        </div>
      </div>

      <div className="container">
        <img className='footer-img' src={footer} alt="" />

        {shov && (
          <div className="foter">
            <p onClick={() => setShov(false)}>X</p>
              <img src={img4} alt="" />
              <img src={img5} alt="" />
              <img src={img6} alt="" />
          </div>
        )}

        <div className="foter2">
          <img
          onClick={ () => setShov(true)}
          className='exchange' 
          src={img7} alt="" 
          />
        </div>

      </div>

    </div>
  )
}

export default App