import { useEffect, useState } from "react"
import Offcanvas from "../components/offcanvas"
import Menu from "../menu.json"
import Query from "../components/query"
console.log(Menu.length)

export default function Home() {

  const [query, setQuery] = useState("cars")
  const [images, setImages] = useState("")

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(
          `https://api.unsplash.com/search/photos?page=1&query=${query}&client_id=6Ud0cWVduQ20Z18yQzzOAOEMAUJiPxkW0j8eoW3VVqM`
        );
        const data = await res.json();
        setImages(data.results[0].urls.small);
      } catch {
        console.log("Some Error Occurred");
      }
    };

    fetchImages();
  }, [query]);

  return (
    <>
      <header>
        <div>
          <nav className="navbar bg-dark fixed">
            <div className="container-fluid">
              <button className="navbar-toggler bg-light px-1" type="button" data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar">
                <span className="navbar-toggler-icon"></span>
              </button>

              <span className="text-white d-flex align-items-center">
                <span className="home my-2 mx-3">
                  <img className="" src="/assets/group.png" alt="" />
                </span>
                <span className="home my-2 mx-3">
                  <img className="" src="/assets/speech-bubble.png" alt="" />
                </span>
                <span className="profile_2 my-2 ms-3">
                  <img src="/assets/profile.avif" alt="Profile" />
                </span>
                <span className="my-2 mx-3">
                  <li className="nav-item dropdown rounded-2">
                    <a className="nav-link dropdown-toggle hover:rounded-2 ps-2" href="#" role="button"
                      data-bs-toggle="dropdown">
                      Victoria
                    </a>
                    <ul className="dropdown-menu dropdown-menu-end bg-dark">
                      <li><a className="dropdown-item" href="#">Profile</a></li>
                      <li><a className="dropdown-item" href="#">Support</a></li>
                      <hr className="dropdown-divider" />
                      <li className="px-1"><a className="dropdown-item bg-danger rounded-5" href="#">Logout</a></li>
                    </ul>
                  </li>
                </span>
              </span>
              {/* <!-- <a className="navbar-brand text-white" href="#">Offcanvas navbar</a> --> */}
              <Offcanvas setQuery={setQuery} />
            </div>
          </nav>
        </div>
      </header>
      <Query images={images}/>

    </>
  )
}


