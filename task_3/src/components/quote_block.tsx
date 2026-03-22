import { useEffect, useState } from 'react'
import { EmailShareButton, EmailIcon, FacebookMessengerShareButton, FacebookIcon, TelegramShareButton, TelegramIcon, WhatsappShareButton, WhatsappIcon, TwitterShareButton, TwitterIcon } from 'react-share';


interface QuoteTypes {
  quote: string;
  author: string;
}

export default function QuoteBlock({ theme }: { theme: string }) {

  const [randQuotes, setRandQuotes] = useState<QuoteTypes | null>(null);
  const [loading, setLoading] = useState(false);

  const shareText = randQuotes
    ? `"${randQuotes.quote}" ~ ${randQuotes.author}`
    : "";

  const fetchQuotes = async () => {
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      console.log(typeof res)
      const quote = await res.json();
      setRandQuotes(quote);
      setLoading(false)
    }
    catch {
      console.log("Some Error Occured")
    }
  }

  useEffect(() => {
    setLoading(true)
    fetchQuotes();
  }, [])
  return (
    <div className='d-flex flex-column align-items-center'>
      <div className='d-flex flex-column justify-content-center align-items-center' style={{ color: theme, filter: "invert(1)" }}>
        <h2 className=''>Quote of the Day</h2>
        {loading ? (
          <div className="spinner-border text-secondary mb-3" role="status"></div>
        ) : (
          <>
            <p className='fw-medium'>"{randQuotes?.quote}"</p>
            <p className='align-self-end fw-medium'>~{randQuotes?.author}</p>
          </>
        )}
        <button onClick={fetchQuotes} className='border-0 rounded-2 bg-secondary px-3 fw-medium'>{loading ? "Loading..." : "Next"}</button>
      </div>

      <div className="d-flex mt-3 gap-3">
        <EmailShareButton url={window.location.href} title='Quote of the Day'> <EmailIcon size={35} round={true} /></EmailShareButton>
        <FacebookMessengerShareButton url={window.location.href} appId={''} title='Quote of the Day'><FacebookIcon size={35} round={true} />
        </FacebookMessengerShareButton>
        <TelegramShareButton url={window.location.href} title='Quote of the Day'> <TelegramIcon size={35} round={true} /></TelegramShareButton>
        <TwitterShareButton url={window.location.href} title='Quote of the Day'> <TwitterIcon size={35} round={true} /></TwitterShareButton>
        <WhatsappShareButton url={window.location.href} title='Quote of the Day' separator=' Shared on WhatsApp '> <WhatsappIcon size={35} round={true} /></WhatsappShareButton>
        <a
          href={`https://web.whatsapp.com/send?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsappIcon size={35} round={true} />
        </a>
      </div>
    </div>
  )
}


