import { Form, Field, Formik } from "formik";
import { useDispatch } from "react-redux";
import { login } from "../redux/auth/operations";

const LoginForm = () => {

    const dispatch = useDispatch();

    const handleSubmit = (values, actions) => {
      
    dispatch(login(values))


    actions.resetForm();
  };
  return (
    <div>
      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        onSubmit={handleSubmit}
      >
        <Form>
          <label htmlFor="email">Email</label>
          <Field id="email" name="email" placeholder="Email"></Field>

          <label htmlFor="password"></label>
          <Field id="password" name="password" placeholder="password"></Field>

          <button type="submit">Login</button>
        </Form>
      </Formik>
    </div>
  );
};

export default LoginForm;
