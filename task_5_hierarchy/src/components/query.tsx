
type QueryProps = {
  images: string
}

export default function Query({ images }: QueryProps) {
  return (
    <div className='queryImage d-flex justify-content-center align-items-center'>
      <img src={images} alt="Query Result" />
    </div>
  )
}


