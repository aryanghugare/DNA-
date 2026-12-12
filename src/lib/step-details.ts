import { CalendarCheck, ClipboardList, MessageCircle, Video } from "lucide-react";

/** Extra detail revealed when a step is chosen: progressive disclosure, so the list stays short. */
export const stepDetails = [
  { icon: ClipboardList, points: ["Your name and WhatsApp number", "Preferred mode and a short note, if you like", "Takes about a minute"] },
  { icon: MessageCircle, points: ["The clinic calls or messages you", "You agree a convenient time", "The process and fees are explained to you"] },
  { icon: Video, points: ["First consultation: about 60–90 minutes", "A detailed conversation about your health", "From wherever you feel comfortable"] },
  { icon: CalendarCheck, points: ["Follow-ups arranged according to your needs", "Your plan and fees shared with you directly", "Questions are welcome at any point"] },
];

