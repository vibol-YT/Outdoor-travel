import Img1 from "../../assets/1.jpg";
import Img2 from "../../assets/2.jpg";
import Img3 from "../../assets/3.jpg";
import { motion } from "framer-motion";
import { SlideUp } from "../../Utility/Animation";

const ExploreData = [
  {
    id: 1,
    title: "Explore the world",
    place: "Norways",
    url: "#",
    image: Img1,
    delay: 0.2,
  },
  {
    id: 2,
    title: "Antelope Canyon",
    place: "USA",
    url: "#",
    image: Img2,
    delay: 0.4,
  },
  {
    id: 3,
    title: "Lakes",
    place: "Austria",
    url: "#",
    image: Img3,
    delay: 0.6,
  },
];

const Explore = () => {
  return (
    <section className="container" id="explore">
      {/* header section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
        className="text-center md:max-w-[650px] mx-auto space-y-4"
      >
        <h3 className="text-3xl" data-aos="fade-up">
          Explore the world
        </h3>
        <p data-aos="fade-up">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
          placeat officia obcaecati nesciunt alias provident quos libero nobis
          hic ab qui in aliquam quia excepturi, natus quaerat quam veniam
          consectetur cupiditate modi sint iste reprehenderit eaque non? Sequi
          quod consequatur debitis laboriosam nihil, enim corrupti illum,
          reprehenderit eos quas ducimus.
        </p>
      </motion.div>
      {/* card section */}
      <motion.div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 place-items-center">
        {ExploreData.map((item) => (
          <motion.div
            variants={SlideUp(item.delay)}
            initial="hidden"
            whileInView="visible"
            key={item.id}
            className="relative"
          >
            <img
              src={item.image}
              alt=""
              className="w-[380px] h-[550px] object-cover rounded-sm shadow-md hover:scale-105"
            />
            <div className="absolute w-full bottom-0 inset-0 bg-brandDark/15">
              <div className="h-full space-py-1 py-6 flex flex-col justify-end items-center">
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="uppercase">{item.place}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      {/* Bottom section */}
      <button className="block mx-auto mt-6 text-brandBlue uppercase font-bold">
        See more
      </button>
    </section>
  );
};

export default Explore;
