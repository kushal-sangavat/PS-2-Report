

export default function Profile() {
const username = sessionStorage.getItem("username")

  return (
    <div>
      <div className="position-relative profile_bg">
        <span className="shadow bg-white p-1 position-absolute">
          <img className='' src="/assets/person.jpg" alt=""/>
        </span>
      </div>
      <div className="mt-5 p-5">
        <div>
          <p className="fw-medium d-inline pe-2 fs-5">Name:</p>
          <span>{username}</span>
        </div>
      </div>
    </div>
  )
}
