export interface FAQ {
    id: string;
    question: string;
    answer: string;
}

export const faqs: FAQ[] = [
    {
        id: "f1",
        question: "Are dental implants painful?",
        answer: "No. The procedure is performed under local anaesthesia. Most patients report minimal discomfort during the process and feel very little pain after the procedure.",
    },
    {
        id: "f2",
        question: "How long do dental implants last?",
        answer: "With proper care, dental implants can last a lifetime. The crown on top typically lasts 10–15 years before it may need replacement due to normal wear.",
    },
    {
        id: "f3",
        question: "How much do veneers cost?",
        answer: "Veneer costs vary based on the number of teeth and material chosen. We offer a free consultation to assess your needs and provide a personalised treatment plan.",
    },
    {
        id: "f4",
        question: "What is the difference between clear aligners and braces?",
        answer: "Clear aligners are removable, virtually invisible, and more comfortable. Traditional braces are fixed and may work better for complex cases. Our doctors will guide you to the right choice.",
    },
    {
        id: "f5",
        question: "How soon can I get an appointment?",
        answer: "We typically offer appointments within 24–48 hours. Use our booking form or call us directly for urgent or same-day consultations.",
    },
    {
        id: "f6",
        question: "Do you offer EMI / payment plans?",
        answer: "Yes, we offer flexible, no-cost EMI options on all major treatments via partnered financial providers. Ask our front desk team for details.",
    },
];
