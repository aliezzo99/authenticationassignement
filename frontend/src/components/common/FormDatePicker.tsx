import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';

interface FormDatePickerProps {
  label: string;
  value: string | null | undefined;
  onChange: (value: string | null) => void;
  required?: boolean;
  disabled?: boolean;
  maxDate?: Dayjs;
  minDate?: Dayjs;
  disableFuture?: boolean;
  disablePast?: boolean;
  helperText?: string;
}

const FormDatePicker = ({
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  maxDate,
  minDate,
  disableFuture = false,
  disablePast = false,
  helperText,
}: FormDatePickerProps) => {
  const dayjsValue = value ? dayjs(value) : null;

  const handleChange = (newValue: Dayjs | null) => {
    if (newValue && newValue.isValid()) {
      onChange(newValue.format('YYYY-MM-DD'));
    } else {
      onChange(null);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        value={dayjsValue}
        onChange={handleChange}
        disabled={disabled}
        maxDate={maxDate}
        minDate={minDate}
        disableFuture={disableFuture}
        disablePast={disablePast}
        slotProps={{
          textField: {
            fullWidth: true,
            margin: 'normal',
            required: required,
            helperText: helperText,
          },
        }}
      />
    </LocalizationProvider>
  );
};

export default FormDatePicker;
