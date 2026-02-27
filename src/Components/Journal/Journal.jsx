import Img5 from "../../assets/5.jpg";
import Img6 from "../../assets/6.jpg";

import { motion } from "framer-motion";
import { SlideUp } from "../../Utility/Animation";

const JournalData = [
  {
    id: 1,
    title: "An Unforgettable",
    about:
      "If you only have one day to visit yosemite National Park and you to make the out of it.",
    url: "#",
    img: Img5,
     date: "March 30, 2025",
    delay: 0.2,
  },
  {
    id: 2,
    title: "Symphonies in Streel",
    about:
      "Crossing the Golden Gate Bridge from San Francisco, you arrive in march even before landing on told ground.",
    url: "#",
    img: Img6,
    date: "March 20, 2025",
    delay: 0.4,
  },
];
const Journal = () => {
  return (
    <section className="container mt-40" id="journal">
      {/*  */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
        className="text-center md:max-w-[650px] mx-auto space-y-4"
      >
        <h3 className="text-3xl">The Journal</h3>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas libero
          quidem quasi ipsum sit dolores ducimus iusto debitis dolore nam, minus
          pariatur optio perferendis cum recusandae numquam. Ullam, id unde.
        </p>
      </motion.div>
      {/* card section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 space-items-center mt-20">
        {JournalData.map((item) => (
          <motion.div
          variants={SlideUp(item.delay)}
            initial="hidden"
            whileInView='visible'            
           key={item.id}>
            <div className="overflow-hidden">
              <img src={item.img} alt="" className="w-full h-[350px] object-cover rounded-sm shadow-md" />
            </div>
            {/* card text section */}
            <div className="space-y-1 py-6 text-center px-12">
                <p className="uppercase">{item.date}</p>
                <p className="text-xl font-semibold font-merriweater">{item.title}</p>
                <p>{item.about}</p>
            </div>
          </motion.div>
        ))}
      </div>
       {/* Bottom section */}
        <button className='block mx-auto mt-6 text-brandBlue uppercase font-bold'>All Post</button>
    </section>
  );
};

export default Journal;
