
import Header from "../components/header";
import { Outlet } from "react-router-dom";

interface HeaderProps {
theme: string;
setTheme: React.Dispatch<React.SetStateAction<string>>;
}

export default function Home({ theme, setTheme }: HeaderProps) {



  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <Outlet/>
    </>
  );
}