type BoxProps = {
  image: string | null;
  onClick: () =>void;
};

const Box: React.FC<BoxProps> = (props) => {

  return (
    <div onClick={props.onClick}className="box bg-secondary rounded-1" > {props.image && <img src={props.image} alt="" />}</div>
  )
}

export default Box
