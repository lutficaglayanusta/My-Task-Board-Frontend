import { Form, Field, Formik } from "formik";
import { useDispatch } from "react-redux";
import { register } from "../redux/auth/operations";

const RegisterForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(register(values));

    actions.resetForm();
  };

  return (
    <div>
      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
        }}
        onSubmit={handleSubmit}
      >
        <Form>
          <label htmlFor="name"> Name</label>
          <Field id="name" name="name" placeholder="Name" />

          <label htmlFor="email">Email</label>
          <Field id="email" name="email" placeholder="Email"></Field>

          <label htmlFor="password"></label>
          <Field id="password" name="password" placeholder="password"></Field>

          <button type="submit">Register</button>
        </Form>
      </Formik>
    </div>
  );
};

export default RegisterForm;
