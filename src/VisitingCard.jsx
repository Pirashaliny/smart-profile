import { useEffect, useRef } from 'react'

// d = profile data (name, position, company, phone, email, website, photo, logo)
export default function VisitingCard({ d, link }) {
  const ref = useRef(null)

  const fill = () => {
    const win = ref.current?.contentWindow
    if (!win?.setCard) return
    win.setCard({ ...d, link })
  }

  // Try calling setCard after load, with a small retry in case QRCode lib loads late
  const handleLoad = () => {
    fill()
    setTimeout(fill, 800)
  }

  useEffect(() => {
    fill()
  }, [d, link])

  return (
    <iframe
      ref={ref}
      onLoad={handleLoad}
      title="Visiting cards"
      src={import.meta.env.BASE_URL + 'cards/smart-visiting-cards.html'}
      style={{ width: '100%', height: '90vh', border: 0, borderRadius: 16 }}
    />
  )
}
