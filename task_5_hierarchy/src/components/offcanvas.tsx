import Menu from "../menu.json"
import { useEffect, useState } from "react"

type OffcanvasProps = {
  setQuery: (query: string) => void
}

type MenuItem = {
  id: number
  parent: string
  icon?: string
  child: MenuItem[]
}

export default function Offcanvas({ setQuery }: OffcanvasProps) {
  const [showId, setShow] = useState<number[]>([])
  const [showId2, setShow2] = useState<number[]>([])
  const [search, setSearch] = useState('')
  const [filteredMenu, setFilteredMenu] = useState<MenuItem[]>(Menu)

  const toggleOffcanvas = (id: number) => {
    setShow(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    )
  }

  const toggleOffcanvas2 = (id: number) => {
    setShow2(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    )
  }


  const filterMenu = (items: MenuItem[], query: string): MenuItem[] => {
    return items.map(item => {
      const matches = item.parent.toLowerCase().includes(query)

      const filteredChildren = filterMenu(item.child, query)

      if (matches || filteredChildren.length > 0) {
        return {
          ...item,
          child: filteredChildren
        }
      }

      return null
    })
      .filter(Boolean) as MenuItem[]
  }



  useEffect(() => {
    const q = search.trim().toLowerCase()
    console.log(typeof q);

    if (!q) {
      setFilteredMenu(Menu)
      setShow([])
      setShow2([])
      return
    }

    const filtered = filterMenu(Menu, q)
    setFilteredMenu(filtered)

    // collect all level1 and level2 ids
    const level1Ids: number[] = []
    const level2Ids: number[] = []

    filtered.forEach(level1 => {
      level1Ids.push(level1.id)

      level1.child.forEach(level2 => {
        level2Ids.push(level2.id)
      })
    })

    setShow(level1Ids)
    setShow2(level2Ids)
  }, [search])

  return (
    <div className="offcanvas offcanvas-start text-white bg-dark" id="offcanvasNavbar"
      aria-labelledby="offcanvasNavbarLabel">
      <div className="offcanvas-header pb-5">
        <div className="profile">
          <img src="/assets/profile.avif" alt="Profile" />
        </div>
        <div className="d-flex flex-column ps-2">
          <p className="mb-0">Victoria Baker</p>
          <p className="text-secondary mb-0">Senior Developer</p>
        </div>
        <button className="btn-close bg-white" data-bs-dismiss="offcanvas"></button>
      </div>
      <div className="d-flex align-items-center py-1 px-3 rounded-5 bg-secondary mx-3 mb-3 ">
        <div className="home">
          <img src="assets/loupe.png" alt="" />
        </div>
        <input
          type="search"
          className="bg-secondary w-100 rounded-5 border-0 py-1 px-2 text-white"
          onChange={(e) => setSearch(e.target.value.toLocaleLowerCase())}
          placeholder="Search..." />
      </div>

      <div className="offcanvas-body">
        <p className="text-secondary ps-2">MAIN</p>

        <ul className="navbar-nav justify-content-start">

          {filteredMenu.map(item => (
            <li className="nav-item py-1 dropdown rounded-2" key={item.id}>
              <span className="home ps-2">
                <img src={item.icon} alt="icon" />
              </span>
              <a className="nav-link dropdown-toggle ps-2" onClick={() => toggleOffcanvas(item.id)}>{item.parent}</a>
              {showId.includes(item.id) && (
                <ul className="bg-dark rounded-1 mx-1">
                  {item.child.map(subItem => (
                    <li className="nav-item py-1 dropdown rounded-2" key={subItem.id} onClick={() => toggleOffcanvas2(subItem.id)}>
                      <a className="nav-link dropdown-toggle ps-2" >• {subItem.parent}</a>
                      {showId2.includes(subItem.id) && (
                        <ul className="bg-dark rounded-1 mx-1">
                          {subItem.child.map(subSubItem => (
                            <li className="nav-item py-1 dropdown rounded-2" key={subSubItem.id} onClick={() => { setQuery(subSubItem.parent), toggleOffcanvas2(subItem.id) }}>
                              <a className="nav-link  ps-2" >{subSubItem.parent}</a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}


