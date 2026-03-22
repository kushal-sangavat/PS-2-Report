import Box from '../components/box'
import cross from '../assets/letter-x.png'
import circle from '../assets/letter-o.png'
import { useState } from 'react';

export default function Home() {

  const [image, setImage] = useState<string[]>(Array(9).fill(""))
  const [turn, setTurn] = useState("X");
  let [count, setCount] = useState(0);
  let [result, setResult] = useState("")
  const [gameCount, setGameCount] = useState(0)
  const [xWins, setXWins] = useState(0)
  const [oWins, setOWins] = useState(0)


  function checkWinner(image: any[]) {
    const win = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];
    for (let i = 0; i < 8; i++) {
      const [a, b, c] = win[i];
      if (image[a] !== "" && image[b] !== "" && image[c] !== "" && image[a] === image[b] && image[a] === image[c]) return true;
    }
    return false;
  }

  function handelClick(num: number) {
    if (result !== "") return
    setCount(count => count + 1);
    const images = Array.from(image)
    if (images[num] !== "") return;

    images[num] = turn === "X" ? cross : circle;
    console.log(images)
    setImage(images);
    setTurn(turn === "X" ? "O" : "X");

    const win = checkWinner(images);
    console.log(win);

    if (win) {
      console.log(`${turn} Won the Game`)
      setResult(`Congratulations🤴: ${turn} Wins`)
      setGameCount(gameCount => gameCount + 1);
      if (turn === "X") {
        setXWins(xWins => xWins + 1);
      } else {
        setOWins(oWins => oWins + 1);
      }
      return
    }
    if (count + 1 === 9) {
      setResult('Draw, Lets try again 💪')
      setGameCount(gameCount => gameCount + 1);
    }
  }


  return (
    <div className="main_bg d-flex flex-column align-items-center p-5">
      <h2 className='text-center'>Show Your Skills with <span className="text-primary">React</span></h2>
      <h4>Tic-Tac-Toe</h4>
      <h5 id="Turns">{result !== "" ? result : `${turn} Turn`}</h5>
      <div className='row  d-flex align-items-center gap-2 py-5'>
        <div className='col'>
          <p className="mb-0 text-center fw-bold fs-4 text-nowrap">{gameCount}<br />Games Played</p>
        </div>
        <div className="col pt-lg-3 d-flex flex-column gap-1 align-items-center">
          <div className="row-1 d-flex gap-1">
            <Box image={image[0]} onClick={() => handelClick(0)} />
            <Box image={image[1]} onClick={() => handelClick(1)} />
            <Box image={image[2]} onClick={() => handelClick(2)} />
          </div>
          <div className="row-1 d-flex gap-1">
            <Box image={image[3]} onClick={() => handelClick(3)} />
            <Box image={image[4]} onClick={() => handelClick(4)} />
            <Box image={image[5]} onClick={() => handelClick(5)} />
          </div>
          <div className="row-1 d-flex gap-1">
            <Box image={image[6]} onClick={() => handelClick(6)} />
            <Box image={image[7]} onClick={() => handelClick(7)} />
            <Box image={image[8]} onClick={() => handelClick(8)} />
          </div>
        </div>
        <div className='col d-flex flex-row gap-4 justify-content-center'>
          <p className='text-center fw-bold fs-4 text-nowrap mb-0'>X Won<br />{xWins}</p>
          <p className='text-center fw-bold fs-4 text-nowrap mb-0'>O Won<br />{oWins} </p>
        </div>
      </div>
      <div className='tooltip-container d-flex position-relative'>
        <button type="button" title="Restart Game" className='m-4 border-0 rounded-1 px-2' onClick={() => { setImage(Array(9).fill("")), setCount(0), setResult(""); }}>Restart</button>
        <p className='position-absolute bg-success px-2 rounded-3 text-white'>hello</p>
      </div>

    </div>
  )
}


