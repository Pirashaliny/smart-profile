// Brand & UI icons using react-icons
import {
  FaWhatsapp, FaInstagram, FaLinkedin, FaGlobe,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaStar,
  FaAddressCard,
} from 'react-icons/fa';

export function IconSaveContact({ size = 20, color = '#fff' }) {
  return <FaAddressCard size={size} color={color} />;
}
export function IconCall({ size = 20, color = '#fff' }) {
  return <FaPhone size={size} color={color} />;
}
export function IconEmail({ size = 20, color = '#fff' }) {
  return <FaEnvelope size={size} color={color} />;
}
export function IconWhatsApp({ size = 20, color = '#fff' }) {
  return <FaWhatsapp size={size} color={color} />;
}
export function IconWebsite({ size = 20, color = '#fff' }) {
  return <FaGlobe size={size} color={color} />;
}
export function IconInstagram({ size = 20, color = '#fff' }) {
  return <FaInstagram size={size} color={color} />;
}
export function IconLinkedIn({ size = 20, color = '#fff' }) {
  return <FaLinkedin size={size} color={color} />;
}
export function IconLocation({ size = 20, color = '#fff' }) {
  return <FaMapMarkerAlt size={size} color={color} />;
}
export function IconReview({ size = 20, color = '#fff' }) {
  return <FaStar size={size} color={color} />;
}

// Map label → icon component
export const ICON_MAP = {
  'Save Contact': IconSaveContact,
  'Call':         IconCall,
  'Email':        IconEmail,
  'WhatsApp':     IconWhatsApp,
  'Website':      IconWebsite,
  'Instagram':    IconInstagram,
  'LinkedIn':     IconLinkedIn,
  'Location':     IconLocation,
  'Google Review':IconReview,
};
