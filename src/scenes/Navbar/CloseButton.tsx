import { useNavbar } from "../../contexts/NavbarContext";
import { XMarkIcon } from "@heroicons/react/24/solid";

const CloseButton = () => {
  const { toggleMenu } = useNavbar();

  return (
    <div className="flex justify-end p-12">
      <button title="close menu" onClick={toggleMenu}>
        <XMarkIcon className="size-6 text-gray-400" />
      </button>
    </div>
  );
};

export default CloseButton;
