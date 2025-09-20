import { SelectedPage, type BenefitType } from "../../shared/types";
import { useNavbar } from "../../contexts/NavbarContext";
import { motion } from "framer-motion";
import Heading from "../../shared/Heading";
import {
  AcademicCapIcon,
  HomeModernIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import Benefit from "./Benefit";
import ActionButton from "../../shared/ActionButton";
import BenefitsPageGraphic from "../../assets/BenefitsPageGraphic.png";

const benefits: Array<BenefitType> = [
  {
    icon: <HomeModernIcon className="size-6" />,
    title: "State of the art facilities",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae ipsam atque beatae architecto",
  },
  {
    icon: <UserGroupIcon className="size-6" />,
    title: "100's of diverse classes",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae ipsam atque beatae architecto",
  },
  {
    icon: <AcademicCapIcon className="size-6" />,
    title: "Exprert & Pro trainers",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae ipsam atque beatae architecto",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.2, staggerChildren: 0.2 },
  },
};

const index = () => {
  const { setSelectedPage } = useNavbar();

  return (
    <motion.section
      id={SelectedPage.Benefits}
      className="mx-auto min-h-full w-5/6 py-20 sm:w-4/5 md:w-5/6 md:py-24"
    >
      {/* HEADING */}
      <motion.div
        onViewportEnter={() => setSelectedPage(SelectedPage.Benefits)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        variants={{
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0 },
        }}
      >
        <Heading>More than just a gym</Heading>
        <p className="my-5 text-sm">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae
          ipsam atque beatae architecto illum eius alias quam fuga et. Eligendi
          at reiciendis eveniet possimus cupiditate illo necessitatibus dolorem
          nisi nostrum!
        </p>
      </motion.div>

      {/* BENEFITS */}
      <motion.div
        className="mt-5 items-center justify-between gap-8 md:flex"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={container}
      >
        {benefits.map((b) => (
          <Benefit
            key={b.title}
            icon={b.icon}
            title={b.title}
            description={b.description}
          />
        ))}
      </motion.div>

      {/* GRAPHICS AND DESCRIPTION */}
      <div className="mt-16 items-center justify-between gap-20 md:mt-28 md:flex">
        {/* GRAPHICS */}
        <img src={BenefitsPageGraphic} alt="" className="mx-auto" />

        {/* DESCRIPTION */}
        <div>
          {/* TITLE */}
          <div className="relative">
            <div className="before:absolute before:-left-20 before:-top-20 before:z-[-1] before:content-abstractwaves">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Heading>
                  Millions of happy members getting{" "}
                  <span className="text-primary-500">fit</span>
                </Heading>
              </motion.div>
            </div>
          </div>

          {/* DESCRIPTION */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <p className="my-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
              reprehenderit debitis magni. Eum voluptatum est mollitia nemo
              harum vero soluta deserunt dolore dicta modi quasi, eius ad nulla
              facilis odit.
            </p>
            <p className="my-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
              reprehenderit debitis magni. Eum voluptatum est mollitia nemo
              harum vero soluta deserunt dolore dicta modi quasi, eius ad nulla
              facilis odit.
            </p>
          </motion.div>

          {/* BUTTON */}
          <div className="relative mt-16">
            <div className="before:absolute before:-bottom-20 before:right-40 before:z-[-1] before:content-sparkles">
              <ActionButton>Join Now</ActionButton>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default index;
