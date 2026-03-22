import { useState, useEffect } from "react"


interface HeaderProps {
setTheme: React.Dispatch<React.SetStateAction<string>>;
}

export default function Colors({setTheme}: HeaderProps) {

  const [color, setColor] = useState("green")

  useEffect(() => {
    setColor(color)
  }, [color]);
  let black = "#ffffff";

  if (color === "#ffffff") {
    black = "black"
  }
  return (
    <div>
      <div className="color_page rounded-4" style={{ backgroundColor: black }}>
        <div className="p-1 rounded-5 d-flex align-items-center" style={{ backgroundColor: black }}>
          <input className='p-0 border-0' type="color" onChange={(e) => {setTheme(e.target.value); setColor(e.target.value);}} />
        </div>
      </div>
    </div>
  )
}


