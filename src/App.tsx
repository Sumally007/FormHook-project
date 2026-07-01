import { useForm, type SubmitHandler } from "react-hook-form"
import FormHook from "./components/FormHook"

interface FormData {
  name: string;
  email: string;
  password: string;
}

const App = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = data => {
    console.log(data);
  }
  return <form onSubmit={handleSubmit(onSubmit)}>
    <div>
      <label htmlFor="name">Name:</label>
      <input type="text" id="name" {...register("name", { required: "Name is required" })} />

      {errors.name && (<p style={{ color: "red" }}>{errors.name.message}</p>)}

    </div>

    <div>
      <label htmlFor="email">Email:</label>
      <input type="email" id="email" {...register("email", {
        required: "Email is required", pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Invalid email address"
        }
      })}

        placeholder="Email" />
      {errors.email && (<div style={{ color: "red" }}>{errors.email.message}</div>)}

      <button type="submit">Submit</button>
    </div>

    <div>
      <input type="password" {...register("password", {
        minLength: {
          value: 8,
          message: "Password must be at least 8 characters",
        },
      })} placeholder="Password" />

      {errors.password && (<div style={{ color: "red" }}>{errors.password.message}</div>)}
    </div>

    <button disabled={isSubmitting}>{isSubmitting ? "Loading..." : "Submit"}</button>
  </form>
}

export default App