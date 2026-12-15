export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  companyOrLocation: string;
  rating: number;
  date: string;
  text: string;
  source: "Google Reviews" | "Learner Testimonial" | "Client Feedback";
  type: "commercial" | "academy";
}

export const reviewsData: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Shyam Sundar",
    role: "Automation Test Engineer",
    companyOrLocation: "Kadapa, Andhra Pradesh",
    rating: 5,
    date: "Recent",
    text: "I am very satisfied with the tutor and training methodology at MOMO IT Technologies. The hands-on practice in Automation Testing and Java made all the difference in clearing my technical rounds. Highly recommended institute in Kadapa!",
    source: "Google Reviews",
    type: "academy",
  },
  {
    id: "rev-2",
    name: "Harish Kumar",
    role: "QA Engineer",
    companyOrLocation: "Kadapa / Hyderabad",
    rating: 5,
    date: "Recent",
    text: "I have learnt Automation testing in this training institute. The practical exposure to real projects, Selenium framework building, and continuous support from the instructors helped me gain solid confidence.",
    source: "Google Reviews",
    type: "academy",
  },
  {
    id: "rev-4",
    name: "Anusha Reddy",
    role: "SDET Intern → Associate Engineer",
    companyOrLocation: "Tirupati, AP",
    rating: 5,
    date: "Recent",
    text: "The best thing about MOMO IT Technologies is their bridge between training and real agency projects. You don't just learn theory; you see how real applications are built and tested. The Google Meet live online sessions were seamless.",
    source: "Learner Testimonial",
    type: "academy",
  },
  {
    id: "rev-5",
    name: "Venkata Raman",
    role: "Software Engineer",
    companyOrLocation: "Kadapa, AP",
    rating: 5,
    date: "Recent",
    text: "The individual attention and practical debugging sessions in Core Java & Selenium are unmatched. In Kadapa, you won't find a better place for genuine technical skills and interview preparation.",
    source: "Google Reviews",
    type: "academy",
  },
];
