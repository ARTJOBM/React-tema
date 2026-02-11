import { useForm } from "react-hook-form";
import "./RegisterForm.css";

type FormData = {
  name: string;
  email: string;
  password: string;
};

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Данные формы:", data);
  };

  return (
    <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
      <h2 className="form-title">Регистрация</h2>

      <div className="form-field">
        <input
          {...register("name", { required: "Имя обязательно" })}
          placeholder="Имя"
        />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>

      <div className="form-field">
        <input
          {...register("email", {
            required: "Email обязателен",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Некорректный email",
            },
          })}
          placeholder="Email"
        />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

      <div className="form-field">
        <input
          type="password"
          {...register("password", { required: "Пароль обязателен" })}
          placeholder="Пароль"
        />
        {errors.password && <p className="error">{errors.password.message}</p>}
      </div>

      <button type="submit" className="submit-btn">
        Зарегистрироваться
      </button>
    </form>
  );
}