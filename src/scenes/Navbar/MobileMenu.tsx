import CloseButton from "./CloseButton";
import Links from "./Links";

const MobileMenu = () => {
  return (
    <div className="fixed bottom-0 right-0 z-40 h-full w-[300px] bg-primary-100">
      <CloseButton />
      <div className="ml-[33%] flex flex-col gap-10 text-2xl">
        <Links />
      </div>
    </div>
  );
};

export default MobileMenu;
