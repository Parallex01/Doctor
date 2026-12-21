import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageCTA from "@/components/shared/PageCTA";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "Answers to common questions about consultations, preparation and follow-up." };
const questions = [
  ["What should I bring to a consultation?", "Bring previous reports, imaging, a current list of medicines and any questions you would like to discuss."],
  ["How do I request an appointment?", "Use the appointment request form and share the best way for the clinic team to contact you."],
  ["Will I need further tests?", "That depends on your history, examination and the information already available. Any recommended investigation will be discussed with you."],
  ["How long will recovery take?", "Recovery varies by procedure and by person. Your care plan will include practical guidance for the period after treatment."],
  ["Can I ask for another opinion?", "Yes. Understanding your options matters. You are welcome to ask questions and take time to make an informed decision."],
];

export default function FAQPage() { return <><section className="bg-ivory pb-24 pt-36 md:pt-44"><Container><div className="max-w-3xl"><span className="eyebrow text-olive">Questions patients ask</span><h1 className="mt-8 font-serif text-[clamp(58px,7vw,112px)] leading-[0.92]">Clear answers, before you arrive.</h1><p className="mt-8 max-w-xl text-lg text-muted">If you cannot find what you need, bring the question to your consultation or send a message to the clinic.</p></div><div className="mt-20 max-w-4xl border-t border-olive/25">{questions.map(([question, answer]) => <details key={question} className="group border-b border-olive/25 py-7"><summary className="flex cursor-pointer list-none items-center justify-between gap-8 font-serif text-3xl marker:hidden"><span>{question}</span><span className="font-sans text-2xl text-olive transition-transform group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-5 text-muted">{answer}</p></details>)}</div></Container></section><PageCTA title="Still have a question?" description="A consultation is the right place to discuss your individual circumstances." /></>; }
