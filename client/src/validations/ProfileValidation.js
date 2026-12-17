import * as yup from 'yup';

export const ProfileValidation = yup.object().shape({
    uname: yup.string().required("name is required..").min(3, "name must be at least 3 chars"),
    // password is optional: leave blank to keep the current one
    password: yup.string().min(6, "password must be 6 chars").max(9, "password must be less than 10 chars"),
    cpassword: yup.string().when("password", {
        is: (pwd) => !!pwd,
        then: (schema) => schema.required("confirm password..").oneOf([yup.ref("password")], "passwords must match"),
        otherwise: (schema) => schema,
    }),
});
