import { TextField, type TextFieldProps } from '@mui/material';

type FormTextFieldProps = TextFieldProps;

const FormTextField = (props: FormTextFieldProps) => {
  return (
    <TextField
      fullWidth
      margin="normal"
      variant="outlined"
      {...props}
    />
  );
};

export default FormTextField;
