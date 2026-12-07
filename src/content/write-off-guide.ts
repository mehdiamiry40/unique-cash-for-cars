import type { Faq } from "@/lib/schema";

/**
 * Shared between the visible guide accordion and its FAQPage schema so the
 * answers presented to readers cannot drift from the structured data.
 *
 * Checked against TMR's written-off vehicle pages (how the scheme works,
 * inspections, notifying) on 7 December 2026. No fee or processing time is
 * quoted here on purpose.
 */
export const writeOffFaqs = [
  {
    question: "What is the difference between a statutory and a repairable write-off in Queensland?",
    answer:
      "Both are vehicles assessed as a total loss and recorded on the written-off vehicle register. A repairable write-off can be registered again once it has been repaired and has passed both a safety certificate inspection and a written-off vehicle inspection. A statutory write-off cannot be re-registered in Australia, so it is only ever worth its parts and its metal.",
  },
  {
    question: "Can a statutory write-off ever be registered again?",
    answer:
      "No. Transport and Main Roads says a statutory written-off vehicle cannot be re-registered in Australia. The status is permanent and stays with the vehicle if it is repaired, sold or moved to another state.",
  },
  {
    question: "How do I check whether a car is a write-off?",
    answer:
      "Search the vehicle's VIN on the Personal Property Securities Register. The written-off vehicle register is shared nationally and is reached through the PPSR, and the same search can show whether the vehicle is recorded as stolen or has money owing on it. A small fee applies to a search.",
  },
  {
    question: "Who tells Transport and Main Roads that a car has been written off?",
    answer:
      "Usually the business that assessed it. Insurers, loss adjusters, dealers, auctioneers and auto parts dismantlers must notify when a notifiable vehicle is assessed as a total loss. If nobody has, for example because the car was uninsured, the owner must notify before selling or disposing of it, using the written-off vehicle notification form F4069.",
  },
  {
    question: "My car is older. Is it recorded as a write-off if the insurer pays it out?",
    answer:
      "Not in Queensland if it was more than 16 years old when it became a total loss. Those vehicles are outside the scheme, so nobody notifies Transport and Main Roads, the registration is not affected by the payout and no written-off vehicle inspection applies.",
  },
  {
    question: "Can I sell a written-off car?",
    answer:
      "Yes, once Transport and Main Roads has been notified where a notification is required. A repairable write-off may suit a repairer who intends to put it back on the road. A statutory write-off is sold for parts and metal. Tell the buyer which classification the car has, and keep the insurer's paperwork and the written-off label with it.",
  },
] as const satisfies readonly Faq[];
