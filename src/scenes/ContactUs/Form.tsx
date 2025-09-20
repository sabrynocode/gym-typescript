import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";

type FormFields = {
  name: string;
  email: string;
  note?: string;
};

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormFields>();
  const inputStyles =
    "w-full rounded-lg bg-primary-100 mb-5 px-5 py-3 placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2";

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="" target="_blank">
      <input
        {...(register("name"),
        {
          required: true,
          maxLength: 55,
        })}
        type="text"
        name="name"
        id=""
        placeholder="Name"
        className={inputStyles}
      />
      {errors.name && (
        <p className="mt-1 text-primary-500">
          {errors.name.type === "required" ? "This field is required!" : ""}
          {errors.name.type === "maxLength" ? "Name length exeeded!" : ""}
        </p>
      )}

      <input
        {...register("email", {
          required: true,
        })}
        type="email"
        name="email"
        id=""
        placeholder="Email"
        className={inputStyles}
      />
      {errors.name && (
        <p className="mt-1 text-primary-500">
          {errors.name.type === "required" ? "This field is required!" : ""}
        </p>
      )}

      <textarea
        {...register("note")}
        name="note"
        id=""
        placeholder="(optional) Write us a note"
        className={inputStyles}
      />

      <button
        title="submit"
        type="submit"
        className="duration-400 mt-5 rounded-lg bg-secondary-500 px-20 py-3 uppercase tracking-wider transition duration-300 hover:bg-[#f4b014] hover:text-white"
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
