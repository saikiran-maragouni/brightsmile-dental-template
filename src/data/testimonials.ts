export interface Testimonial {
    id: string;
    name: string;
    location: string;
    rating: number;
    review: string;
    treatment: string;
}

export const testimonials: Testimonial[] = [
    {
        id: "t1",
        name: "Priya Sharma",
        location: "Manikonda, Hyderabad",
        rating: 5,
        review: "Got my dental implants done here. The team was professional, caring, and the results are absolutely stunning. Best decision I ever made!",
        treatment: "Dental Implants",
    },
    {
        id: "t2",
        name: "Rahul Verma",
        location: "Gachibowli, Hyderabad",
        rating: 5,
        review: "My veneers look incredibly natural. Dr. was very patient in explaining the entire process. The clinic is clean, modern, and comfortable.",
        treatment: "Porcelain Veneers",
    },
    {
        id: "t3",
        name: "Ananya Reddy",
        location: "Kondapur, Hyderabad",
        rating: 5,
        review: "Used clear aligners for 8 months and my smile is completely transformed. Zero pain, super convenient, and the staff is so friendly!",
        treatment: "Clear Aligners",
    },
    {
        id: "t4",
        name: "Kiran Mehta",
        location: "Banjara Hills, Hyderabad",
        rating: 5,
        review: "Teeth whitening was done in just one visit. Results were instant and beyond my expectations. Highly recommend BrightSmile!",
        treatment: "Teeth Whitening",
    },
];
