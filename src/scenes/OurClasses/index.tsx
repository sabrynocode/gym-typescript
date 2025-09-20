import { motion } from "framer-motion";
import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.png";
import image4 from "../../assets/image4.png";
import image5 from "../../assets/image5.png";
import image6 from "../../assets/image6.png";
import Heading from "../../shared/Heading";
import { SelectedPage, type ClassType } from "../../shared/types";
import { useNavbar } from "../../contexts/NavbarContext";
import Class from "./Class";

const classes: Array<ClassType> = [
  {
    name: "Weight training classes",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, sint! Accusantium dicta mollitia architecto dolores fugit aut, magnam corrupti incidunt sed voluptas quia iure alias, cupiditate necessitatibus modi, inventore natus!",
    image: image1,
  },
  {
    name: "Weight training classes",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, sint! Accusantium dicta mollitia architecto dolores fugit aut, magnam corrupti incidunt sed voluptas quia iure alias, cupiditate necessitatibus modi, inventore natus!",
    image: image2,
  },
  {
    name: "Weight training classes",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, sint! Accusantium dicta mollitia architecto dolores fugit aut, magnam corrupti incidunt sed voluptas quia iure alias, cupiditate necessitatibus modi, inventore natus!",
    image: image3,
  },
  {
    name: "Weight training classes",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, sint! Accusantium dicta mollitia architecto dolores fugit aut, magnam corrupti incidunt sed voluptas quia iure alias, cupiditate necessitatibus modi, inventore natus!",
    image: image4,
  },
  {
    name: "Weight training classes",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, sint! Accusantium dicta mollitia architecto dolores fugit aut, magnam corrupti incidunt sed voluptas quia iure alias, cupiditate necessitatibus modi, inventore natus!",
    image: image5,
  },
  {
    name: "Weight training classes",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, sint! Accusantium dicta mollitia architecto dolores fugit aut, magnam corrupti incidunt sed voluptas quia iure alias, cupiditate necessitatibus modi, inventore natus!",
    image: image6,
  },
];

const index = () => {
  const { setSelectedPage } = useNavbar();

  return (
    <section
      id={SelectedPage.OurClasses}
      className="w-full bg-primary-100 py-40"
    >
      <motion.div
        onViewportEnter={() => setSelectedPage(SelectedPage.OurClasses)}
      >
        <motion.div
          className="mx-auto w-5/6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
        >
          <div className="md:w-3/5">
            <Heading>Our Classes</Heading>
            <p className="py-5">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Dignissimos, sint! Accusantium dicta mollitia architecto dolores
              fugit aut, magnam corrupti incidunt sed voluptas quia iure alias,
              cupiditate necessitatibus modi, inventore natus!
            </p>
          </div>
        </motion.div>

        <div className="mt-10 h-[350px] w-full overflow-x-auto overflow-y-hidden">
          <ul className="w-[2800px] whitespace-nowrap">
            {classes.map((item, index) => (
              <Class
                key={index}
                name={item.name}
                description={item.description}
                image={item.image}
              />
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

export default index;
