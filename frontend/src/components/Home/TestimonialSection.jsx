import React from 'react';
import './TestimonialSection.css'; // Import CSS file for animations
import test1 from '../../assets/Testmonials-img/test1.jpg';
import test2 from '../../assets/Testmonials-img/test2.jpg';
import test3 from '../../assets/Testmonials-img/test3.jpg';
import test4 from '../../assets/Testmonials-img/test4.jpg';
import test5 from '../../assets/Testmonials-img/test5.jpg';
import test6 from '../../assets/Testmonials-img/test6.jpg';
import test7 from '../../assets/Testmonials-img/test7.jpg';
import test8 from '../../assets/Testmonials-img/test8.jpg';
import test9 from '../../assets/Testmonials-img/test9.jpg';
import test10 from '../../assets/Testmonials-img/test10.jpg';
import test11 from '../../assets/Testmonials-img/test11.jpg';
import test12 from '../../assets/Testmonials-img/test12.jpg';
import test13 from '../../assets/Testmonials-img/test13.jpg';
import test14 from '../../assets/Testmonials-img/test14.jpg';
import test15 from '../../assets/Testmonials-img/test15.jpg';
import test16 from '../../assets/Testmonials-img/test16.jpg';
import test17 from '../../assets/Testmonials-img/test17.jpg';
import test18 from '../../assets/Testmonials-img/test18.jpg';



import test19 from '../../assets/Testmonials-img/test19.jpg';
import test20 from '../../assets/Testmonials-img/test20.jpg';
import test21 from '../../assets/Testmonials-img/test21.jpg';
import test22 from '../../assets/Testmonials-img/test22.jpg';
import test23 from '../../assets/Testmonials-img/test23.jpg';
import test24 from '../../assets/Testmonials-img/test24.jpg';
import test25 from '../../assets/Testmonials-img/test25.jpg';




const testimonials = [
  { image: test1, name: 'John Doe', comment: 'This platform made CBC management so easy for me. Highly recommend it!' },
  { image: test2, name: 'Jane Smith', comment: 'Amazing experience! It really helped me track my students\' progress.' },
  { image: test3, name: 'Mark Johnson', comment: 'As a teacher, this tool saved me hours of work each week.' },
  { image: test4, name: 'Emily Davis', comment: 'I can finally keep up with my child\'s school activities easily.' },
  { image: test5, name: 'Chris Lee', comment: 'Very useful for parents! It keeps me updated on my child\'s performance.' },
  { image: test6, name: 'Amanda Brown', comment: 'The reports and assessments are so much clearer now.' },
  { image: test7, name: 'Tom White', comment: 'Great platform for managing teacher-student communication.' },
  { image: test8, name: 'Laura Green', comment: 'I love how the system tracks student progress with ease.' },
  { image: test9, name: 'Alex Wright', comment: 'Wonderful tool for schools! It really simplifies grading and reporting.' },
  { image: test10, name: 'Sophia Black', comment: 'It\'s a must-have tool for every school!' },


  { image: test11, name: 'Emily Davis', comment: 'I can finally keep up with my child\'s school activities easily.' },
  { image: test12, name: 'Chris Lee', comment: 'Very useful for parents! It keeps me updated on my child\'s performance.' },
  { image: test13, name: 'Amanda Brown', comment: 'The reports and assessments are so much clearer now.' },

];

const testimonials2 = [
  { image: test14, name: 'Tom White', comment: 'Great platform for managing teacher-student communication.' },
  { image: test15, name: 'Laura Green', comment: 'I love how the system tracks student progress with ease.' },
  { image: test16, name: 'Alex Wright', comment: 'Wonderful tool for schools! It really simplifies grading and reporting.' },
  { image: test17, name: 'Sophia Black', comment: 'It\'s a must-have tool for every school!' },
  { image: test18, name: 'Sophia Black', comment: 'It\'s a must-have tool for every school!' },

  { image: test19, name: 'Tom White', comment: 'Great platform for managing teacher-student communication.' },
  { image: test20, name: 'Laura Green', comment: 'I love how the system tracks student progress with ease.' },
  { image: test21, name: 'Alex Wright', comment: 'Wonderful tool for schools! It really simplifies grading and reporting.' },
  { image: test22, name: 'Sophia Black', comment: 'It\'s a must-have tool for every school!' },
  { image: test23, name: 'Sophia Black', comment: 'It\'s a must-have tool for every school!' },
  { image: test24, name: 'Tom White', comment: 'Great platform for managing teacher-student communication.' },
  { image: test25, name: 'Laura Green', comment: 'I love how the system tracks student progress with ease.' },

]

const TestimonialSection = () => {
  return (
    <div className="testimonial-section mt-20">
      <h2 className="text-3xl font-bold text-center text-[#00EFFF] mb-8">What Our Users Are Saying</h2>
      <div className="testimonials-container flex gap-4 overflow-hidden">
        {testimonials.slice(0, 5).map((testimonial, index) => (
          <div key={index} className="testimonial-card testimonial-card-left">
            <img src={testimonial.image} alt={testimonial.name} className="w-24 h-24 rounded-full" />
            <div className="testimonial-content">
              <blockquote className="italic mb-2">"{testimonial.comment}"</blockquote>
              <p className="font-semibold">{testimonial.name}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="testimonials-container flex gap-4 overflow-hidden mt-10">
        {testimonials.slice(5).map((testimonial, index) => (
          <div key={index} className="testimonial-card testimonial-card-right">
            <img src={testimonial.image} alt={testimonial.name} className="w-24 h-24 rounded-full" />
            <div className="testimonial-content">
              <blockquote className="italic mb-2">"{testimonial.comment}"</blockquote>
              <p className="font-semibold">{testimonial.name}</p>
            </div>
          </div>
        ))}
      </div>

        <div className="testimonials-container flex gap-4 overflow-hidden mt-10">
        {testimonials2.slice(5).map((testimonial, index) => (
          <div key={index} className="testimonial-card testimonial-card-right">
            <img src={testimonial.image} alt={testimonial.name} className="w-24 h-24 rounded-full" />
            <div className="testimonial-content">
              <blockquote className="italic mb-2">"{testimonial.comment}"</blockquote>
              <p className="font-semibold">{testimonial.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;
