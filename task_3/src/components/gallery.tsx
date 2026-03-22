import { useEffect, useState } from "react";
import Modal from "../components/modal"

type GalleryProps = {
  theme: string;
};

export default function Gallery({ theme }: GalleryProps) {
  const [images, setImages] = useState<any[]>([]);
  let [page, setPage] = useState<number>(1);
  const [per_page, setPer_Page] = useState<number>(10);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(
          `https://api.unsplash.com/photos?page=${page}&per_page=${per_page}&client_id=6Ud0cWVduQ20Z18yQzzOAOEMAUJiPxkW0j8eoW3VVqM`
        );
        const data = await res.json();
        setImages(data);
        console.log(data);
        console.log(per_page);
      } catch {
        console.log("Some Error Occurred");
      }
    };

    fetchImages();
  }, [page, per_page]);

  const nextPage = () => {
    if (page < 10) {
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  return (
    <div
      className="d-flex flex-column align-items-center gallery_img gap-4"
      style={{ backgroundColor: theme }}
    >
      <h1 style={{ color: theme, filter: "invert(1)" }}>Image Gallery (Page: {page})</h1>

      <div className="d-flex flex-column gap-3 scroll bg-white p-4 m-4">
        {images.map((image) => (
          <img
            key={image.id}
            src={image.urls.regular}
            alt="unsplash"
            onClick={() => setSelectedImage(image.urls.regular)}
          />
        ))}
      </div>

      <div className="d-flex mb-5">
        <button
          onClick={prevPage}
          disabled={page === 1}
          className="border-0 border-end border-secondary px-2"
        >
          Prev
        </button>

        <button
          className="border-0 border-end border-start border-secondary px-2"
          onClick={() => setPage(page)}>{page}
        </button>

        <button
          className="border-0 border-end border-start border-secondary px-2"
          onClick={() => setPage(page + 1)}
          disabled={page === 10}>{page + 1}
        </button>

        <button
          className="border-0 border-end border-start border-secondary px-2"
          onClick={() => setPage(page + 2)}
          disabled={page >= 9}>{page + 2}
        </button>

        <button
          onClick={nextPage}
          disabled={page === 10}
          className="border-0 border-start border-secondary px-2"
        >
          Next
        </button>

        <input
          className="ms-4"
          type="number"
          min="2"
          max="10"
          value={per_page}
          onChange={(e) => {
            const value = Number(e.target.value);

            if (value < 2) {
              setPer_Page(2);
            } else if (value > 10) {
              setPer_Page(10);
            } else {
              setPer_Page(value);
            }
          }}></input>
      </div>
      {selectedImage && (
        <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </div>
  );
}