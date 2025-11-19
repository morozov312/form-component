import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";

import styles from "./LoginForm.module.css";
import {loginSchema, type LoginFormValues} from "@/validation/loginSchema";
import {fakeLogin} from "@/api/auth.ts";

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: {errors, isSubmitting},
    reset,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      login: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    console.log("form data", data);

    const response = await fakeLogin(data);

    if (response.ok) {
      reset();
      alert("Logged in successfully!");
    }
  };

  return (
    <div>
      <img
        className="h-16"
        src="https://static.coherentcommons.com/img/logos/logo.svg"
        alt="Policy Commons"
        width="200"
      />

      {/* action убираем, работаем через handleSubmit */}
      <form onSubmit={handleSubmit(onSubmit)} className="min-w-96" noValidate>
        <div className="flex flex-col">
          <div className="mt-16 flex flex-col gap-2">
            <h1 className="text-xl font-semibold">Log in to your account</h1>
            <p className="mb-4 text-gray-600">
              Don&apos;t have an account yet?
              <a href="#" className="underline underline-offset-2">
                {" "}
                Create one here
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2">
          <label htmlFor="id_login">Email address</label>
          <input
            type="email"
            id="id_login"
            // имя поля должно совпадать со схемой: "login"
            {...register("login")}
            className={`${styles.formInput} ${
              errors.login ? styles.formInputError : ""
            }`}
          />
          {errors.login && (
            <p className={styles.errorText}>{errors.login.message}</p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <label htmlFor="id_password">Password</label>
          <input
            type="password"
            id="id_password"
            {...register("password")}
            className={`${styles.formInput} ${
              errors.password ? styles.formInputError : ""
            }`}
          />
          {errors.password && (
            <p className={styles.errorText}>{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          className={`${styles.btn} mt-10 h-10 w-full`}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className={styles.dots}>
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
            </span>
          ) : (
            "Log in"
          )}
        </button>
        <div className="mt-4 text-center">
          <a
            className="text-sm text-gray-500 underline hover:text-gray-600"
            href="#"
          >
            Forgot your password?
          </a>
        </div>
      </form>
    </div>
  );
};
