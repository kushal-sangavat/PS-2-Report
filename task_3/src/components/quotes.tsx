import QuoteBlock from "./quote_block";

type QuotesProps = {
  theme: string;
}

export default function Quotes({theme}: QuotesProps) {
  return (
    <>
      <div className="quotes_bg d-flex justify-content-center align-items-center">
        <div className="rounded-4 p-3 d-flex justify-content-center align-items-center m-4" style={{ backgroundColor: theme}}>
          <QuoteBlock theme={theme}/>
        </div>
      </div>
    </>
  )
}

