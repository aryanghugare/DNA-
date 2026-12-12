/**
 * Draft policy content. These are starting templates written from the brief and must be
 * reviewed (ideally by a legal professional) and completed before the site goes live.
 */
export type Policy = { title: string; intro: string; sections: { heading: string; body: string[] }[] };

export const policyContent: Record<string, Policy> = {
  "privacy-policy": {
    title: "Privacy policy",
    intro: "This policy explains what information DNA — Dr. Neha Answers collects through this website, why we collect it, how we use it and how we protect it.",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "When you submit an enquiry, we collect the details you provide: your name, mobile / WhatsApp number, email address (if given), delivery city or PIN code, product and quantity of interest, preferred consultation time and any message you write.",
          "We do not ask for detailed medical history through the website forms. Please share sensitive health information only during your consultation.",
        ],
      },
      {
        heading: "Why we collect it",
        body: ["To respond to your enquiry, arrange consultations, confirm product availability, price and delivery, and communicate with you about your request."],
      },
      {
        heading: "How we protect it",
        body: [
          "Enquiries are stored securely and are only accessible to authorised DNA staff through a password-protected dashboard. We do not sell or rent your personal information.",
        ],
      },
      {
        heading: "Your choices",
        body: ["You can ask us to access, correct or delete the information you have shared by contacting us using the details on our Contact page."],
      },
    ],
  },
  "terms-of-use": {
    title: "Terms of use",
    intro: "By using this website you agree to these terms. Please read them carefully.",
    sections: [
      {
        heading: "Information on this website",
        body: [
          "Content on this website is provided for general information and health education. It is not a substitute for a personal consultation, diagnosis or treatment by a qualified practitioner.",
          "Online consultation is not an emergency service. If you have severe or urgent symptoms, contact local emergency services or attend an appropriate medical facility.",
        ],
      },
      {
        heading: "Acceptable use",
        body: ["You agree not to misuse the website, submit false information, attempt to access restricted areas or interfere with its operation."],
      },
      {
        heading: "Enquiries are not contracts",
        body: ["Submitting a consultation or purchase enquiry does not create a confirmed booking or order. Bookings and orders are confirmed only once details and payment are agreed with you directly."],
      },
    ],
  },
  "consultation-policy": {
    title: "Consultation policy",
    intro: "How appointments, cancellations, rescheduling and payments work for online consultations.",
    sections: [
      {
        heading: "Appointments",
        body: [
          "Consultations are held online by prior appointment through an agreed video-call platform. The first consultation may take approximately 60–90 minutes; follow-ups are arranged according to individual needs.",
        ],
      },
      { heading: "Fees & payment", body: ["Consultation fees and payment terms are communicated to you directly before your appointment is confirmed. [Add final fee and payment terms.]"] },
      { heading: "Cancellation & rescheduling", body: ["[Add notice period required for cancellation or rescheduling and any applicable charges.]"] },
    ],
  },
  "shipping-and-returns": {
    title: "Shipping & returns",
    intro: "Delivery coverage, charges, timelines and our process for damaged products, returns and refunds.",
    sections: [
      { heading: "Delivery coverage & charges", body: ["Delivery availability is checked using your city / PIN code. Delivery charges are confirmed with you before payment. [Add coverage areas and charges.]"] },
      { heading: "Dispatch timelines", body: ["[Add typical dispatch and delivery times.]"] },
      { heading: "Damaged products", body: ["If your product arrives damaged, please contact us within [X] days of delivery with photographs of the product and packaging. [Add process.]"] },
      { heading: "Returns & refunds", body: ["[Add return eligibility, process and refund timelines.]"] },
    ],
  },
  "product-disclaimer": {
    title: "Product disclaimer",
    intro: "Important information about Avelyn hair care products.",
    sections: [
      {
        heading: "Product information",
        body: [
          "Avelyn products are cosmetic hair and scalp care products. They are not intended to diagnose, treat, cure or prevent any disease, and no claim of hair regrowth is made.",
          "Ingredient lists shown on this website are based on the product concept. The final ingredient declaration, directions, precautions and manufacturer details will be published once confirmed.",
        ],
      },
      { heading: "Precautions", body: ["Patch-test guidance and product-specific precautions will be published after professional review. Discontinue use if irritation occurs. For external use only."] },
      { heading: "Manufacturer details", body: ["[Add manufacturer name, address, licence details and legally required declarations.]"] },
    ],
  },
};
