import Logo from "../../assets/Logo.png";

const index = () => {
  return (
    <footer className="bg-primary-100 py-16">
      <div className="mx-auto w-5/6 justify-center gap-16 md:flex">
        <div className="mt-16 basis-1/2 md:mt-0">
          <img src={Logo} alt="logo" />
          <p className="my-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
            repellat quia modi dolorem facere unde placeat molestias architecto
            illum asperiores. Iste nulla totam fugit. Amet incidunt ducimus
            quibusdam iure veritatis.
          </p>
          <p>All Rights Reserved.</p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
          <h4 className="font-bold">Links</h4>
          <p className="mt-5">Some Link</p>
          <p className="mt-5">Some Link</p>
          <p className="mt-5">Some Link</p>
        </div>

        <div className="mt-16 basis-1/4 md:mt-0">
          <h4 className="font-bold">Contact Us</h4>
          <p className="mt-5">Some Link</p>
          <p className="mt-5">Some Number</p>
        </div>
      </div>
    </footer>
  );
};

export default index;
