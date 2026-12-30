import { useEffect, useRef } from 'react'

// d = profile data (name, position, company, phone, email, website, photo, logo)
export default function VisitingCard({ d, link }) {
  const ref = useRef(null)
  const fill = () => ref.current?.contentWindow?.setCard?.({ ...d, link })
  useEffect(() => { fill() }, [d, link])
  return (
    <iframe ref={ref} onLoad={fill} title="Visiting cards"
      src={import.meta.env.BASE_URL + 'cards/smart-visiting-cards.html'}
      style={{ width: '100%', height: '90vh', border: 0, borderRadius: 16 }} />
  )
}
