import { useNavigate } from "react-router-dom";
import Colors from "../components/colors";


type HeaderProps = {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
};

export default function Header({ theme, setTheme }: HeaderProps) {
  const username = sessionStorage.getItem("username");
  const navigate = useNavigate();

  return (
    <header className="home" style={{ backgroundColor: theme }}>
      <div className="d-flex py-2 px-3 fw-bold ">
        <img onClick={() => navigate("welcome")} src="/assets/laugh.png" alt="fun" />
        <div className="profile item_2 d-flex align-items-center gap-3">
          <p className="mb-0 " style={{ color: theme, filter: "invert(1)" }}>Hello {username}</p>
          <img onClick={() => navigate("profile")} src="/assets/user.png" alt="" />
          <Colors setTheme={setTheme} />
          <p onClick={() => navigate("quotes")} className="mb-0 nav_item" style={{ color: theme, filter: "invert(1)" }}>Quotes</p>
          <p onClick={() => navigate("gallery")} className="mb-0 nav_item" style={{ color: theme, filter: "invert(1)" }}>Gallery</p>
          <p onClick={() => navigate("/")} className="mb-0 nav_item" style={{ color: theme, filter: "invert(1)" }}>Logout</p>
        </div>
      </div>
    </header>
  );
}