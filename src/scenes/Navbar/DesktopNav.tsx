import ActionButton from "../../shared/ActionButton";
import Links from "./Links";

const DesktopNav = () => {
  const flexBetween = "flex items-center justify-between";

  return (
    <div className={`${flexBetween} w-full`}>
      <div className={`${flexBetween} gap-8 text-sm`}>
        <Links />
      </div>

      <div className={`${flexBetween} gap-8`}>
        <p>Sign In</p>
        <ActionButton>Become a Member</ActionButton>
      </div>
    </div>
  );
};

export default DesktopNav;
