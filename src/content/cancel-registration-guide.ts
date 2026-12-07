import type { Faq } from "@/lib/schema";

/**
 * Shared between the visible guide accordion and its FAQPage schema so the
 * answers presented to readers cannot drift from the structured data.
 *
 * Checked against TMR's "Cancelling your registration" page on 7 December
 * 2026. No fee amount, address or processing time is quoted here on purpose:
 * those change, and the guide links to TMR for them.
 */
export const cancelRegistrationFaqs = [
  {
    question: "Do I have to cancel my registration when I sell my car in Queensland?",
    answer:
      "No. If the car stays registered and goes to a new owner, the registration is transferred, not cancelled. Cancellation applies when the vehicle is being sold unregistered, sold for parts or dismantling, written off, or registered in another state. A registered vehicle sold for parts must be de-registered before it is sold.",
  },
  {
    question: "Who can cancel a Queensland registration?",
    answer:
      "A registered operator listed on the registration, or a representative of the organisation listed as the registered operator. A buyer, a wrecker or a tow truck driver cannot cancel it for you. If the registered operator has died, the registration is transferred to the estate or to another person before it is cancelled, so that any refund reaches the right person.",
  },
  {
    question: "What form do I need to cancel my registration?",
    answer:
      "The cancellation of registration form, F3517, from Transport and Main Roads. Use one form for each registration, complete the declarations in Section 7 and sign it as the registered operator. Personalised or customised plates that you also want cancelled need their own form, F5339.",
  },
  {
    question: "Do I have to hand in my number plates?",
    answer:
      "Usually. General-issue plates are handed in when you lodge the cancellation, and a car has two. You can keep personalised or customised plates. If the plates were lost, stolen or destroyed you declare that on the form, and if another state's authority has already taken them you use its plate surrender receipt.",
  },
  {
    question: "Will I get a refund when I cancel my registration?",
    answer:
      "You may, if the registration is current and in your name in Queensland when the cancellation is requested. The refund covers the unused portion of the registration and of the compulsory third party insurer's premium. Some fees and levies are not refunded, and a cancellation fee is deducted. If an insurer has taken over the registration as part of a claim, you may not be eligible.",
  },
  {
    question: "Can I cancel my registration by email?",
    answer:
      "Only in some cases. Transport and Main Roads accepts the cancellation form in person, by mail or by email, and email is for registrations where the plates have already been surrendered or do not have to be. Use the addresses on its current cancellation page.",
  },
  {
    question: "Can I still drive the car after the registration is cancelled?",
    answer:
      "Not as a registered vehicle. Once the registration is cancelled the car is unregistered, so a trip on the road needs an unregistered vehicle permit and CTP cover unless one of the listed exemptions applies. A car that is not safe to drive has to be towed or transported.",
  },
] as const satisfies readonly Faq[];
