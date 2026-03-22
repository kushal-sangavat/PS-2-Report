import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

interface ModalProps {
  image: string;
  onClose: () => void;
};

export default function Modal({ image, onClose }: ModalProps) {
  return (
    <div className="modal_bg position-fixed d-flex justify-content-center">
      <div className="d-flex justify-content-center align-items-center">
        <div className="">

          <div className="modal-header">
            <button
              type="button"
              className="btn-close pb-3"
              onClick={onClose}
            ></button>
          </div>
          <div className="zoom_img">
            <TransformWrapper>
              <TransformComponent>
                <img src={image} alt="preview" className="img-fluid" />
              </TransformComponent>
            </TransformWrapper>
          </div>

        </div>
      </div>
    </div>
  )
}


