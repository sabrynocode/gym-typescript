import { motion } from "framer-motion";
import ContactUsPageGraphic from "../../assets/ContactUsPageGraphic.png";
import { useNavbar } from "../../contexts/NavbarContext";
import { SelectedPage } from "../../shared/types";

import Heading from "../../shared/Heading";
import Form from "./Form";

const index = () => {
  const { setSelectedPage } = useNavbar();

  return (
    <section id={SelectedPage.ContactUs} className="mx-auto w-5/6 pb-32 pt-24">
      <motion.div
        onViewportLeave={() => setSelectedPage(SelectedPage.ContactUs)}
      >
        {/* HEADER */}
        <motion.div
          className="md:w-3/5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: {
              opacity: 0,
              x: -50,
            },
            visible: {
              opacity: 1,
              x: 0,
            },
          }}
        >
          <Heading>
            <span className="text-primary-500">Join now</span> to get in shape
          </Heading>
          <p className="my-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
            perspiciatis odit dolorem eveniet voluptates dolorum ad molestias
            asperiores odio corporis, ut voluptatibus consectetur, accusantium
            repellat minima magnam cupiditate, vel temporibus?
          </p>
        </motion.div>

        {/* FORM & IMAGE */}
        <div className="mt-10 justify-between gap-8 md:flex">
          <motion.div
            className="mt-10 basis-3/5 md:mt-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            variants={{
              hidden: {
                opacity: 0,
                y: 50,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
          >
            {/* FORM */}
            <Form />
          </motion.div>

          {/* IMAGE */}
          <motion.div
            className="relative mt-16 basis-2/5 md:mt-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            variants={{
              hidden: {
                opacity: 0,
                y: 50,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
          >
            <div className="w-full before:absolute before:-bottom-20 before:-right-20 before:z-[-1] md:before:content-evolvetext">
              <img
                className="w-full"
                src={ContactUsPageGraphic}
                alt="contact-us-page-graphic"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default index;
