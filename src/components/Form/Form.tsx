
import { useState } from 'react';
import { Box, TextField, FormControlLabel, Checkbox } from '@mui/material';

export default function Form() {
  const [checked, setChecked] = useState(false);

  return (
    <Box
      component="form"
      sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: 300 }}
      noValidate
      autoComplete="off"
    >
      <TextField
        required
        id="outlined-required"
        label="Required"
        defaultValue="Hello World"
      />

      <FormControlLabel
        control={
          <Checkbox
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
        }
        label="Согласен"
      />
    </Box>
  );
}