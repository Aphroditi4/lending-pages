import React from "react";
import { TestimonialsColumn } from "./testimonials-columns-1";

const Testimonials = () => {
  const testimonials = [
    [
      {
        text: "TalentAI has transformed our recruitment process entirely. We've reduced time-to-hire while improving placement quality.",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "Michael Thompson",
        role: "CEO, Elite Recruiters"
      },
      {
        text: "The bias-free assessment has been a game-changer. We've increased diversity hires without compromising on quality.",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        name: "Jennifer Martinez",
        role: "Head of Talent"
      },
      {
        text: "TalentAI's skill mapping understands technical requirements better than any system we've used.",
        image: "https://randomuser.me/api/portraits/men/52.jpg",
        name: "David Chen",
        role: "Director, TechTalent"
      },
      {
        text: "The platform has revolutionized how we approach candidate assessment and matching.",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
        name: "Rachel Green",
        role: "Senior Recruiter"
      },
      {
        text: "We've seen dramatic improvements in both speed and quality of our placements.",
        image: "https://randomuser.me/api/portraits/men/28.jpg",
        name: "Tom Wilson",
        role: "Talent Manager"
      }
    ],
    [
      {
        text: "Predictive analytics give us incredible insights. We can confidently present the right candidates every time.",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        name: "Sarah Williams",
        role: "Managing Partner"
      },
      {
        text: "Implementation was seamless. We're processing 10x more applications with half the team.",
        image: "https://randomuser.me/api/portraits/men/46.jpg",
        name: "Robert Anderson",
        role: "VP Operations"
      },
      {
        text: "Starting my agency with TalentAI was the best decision. It levels the playing field.",
        image: "https://randomuser.me/api/portraits/women/29.jpg",
        name: "Emily Johnson",
        role: "Founder, NextGen"
      },
      {
        text: "The AI understands nuanced requirements that traditional systems miss completely.",
        image: "https://randomuser.me/api/portraits/men/38.jpg",
        name: "Mark Davis",
        role: "Recruitment Director"
      },
      {
        text: "Our clients are amazed by the quality and speed of our candidate recommendations.",
        image: "https://randomuser.me/api/portraits/women/55.jpg",
        name: "Patricia Moore",
        role: "Account Manager"
      }
    ],
    [
      {
        text: "The AI's ability to predict candidate success is remarkably accurate. It's like having an expert 24/7.",
        image: "https://randomuser.me/api/portraits/men/33.jpg",
        name: "James Mitchell",
        role: "Recruitment Lead"
      },
      {
        text: "We've increased our placement success rate significantly. TalentAI is essential to our operations.",
        image: "https://randomuser.me/api/portraits/women/47.jpg",
        name: "Lisa Chang",
        role: "Director, Smart Hire"
      },
      {
        text: "The platform helps us build better, more inclusive teams. The results speak for themselves.",
        image: "https://randomuser.me/api/portraits/men/42.jpg",
        name: "Daniel Roberts",
        role: "CEO, Future Talent"
      },
      {
        text: "TalentAI has given us a competitive edge we never thought possible in recruitment.",
        image: "https://randomuser.me/api/portraits/women/40.jpg",
        name: "Amanda Foster",
        role: "HR Director"
      },
      {
        text: "The time savings alone have transformed our business model and profitability.",
        image: "https://randomuser.me/api/portraits/men/50.jpg",
        name: "Steven Clark",
        role: "Operations Lead"
      }
    ]
  ];

  return (
    <section id="testimonials" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-8 md:px-12 lg:px-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by leading recruitment agencies worldwide
          </p>
        </div>

        <div className="relative mt-6 max-h-[700px] overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white to-transparent z-10"></div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 items-start justify-center">
            <TestimonialsColumn testimonials={testimonials[0]} duration={15} />
            <TestimonialsColumn testimonials={testimonials[1]} duration={20} className="hidden md:block" />
            <TestimonialsColumn testimonials={testimonials[2]} duration={17} className="hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;