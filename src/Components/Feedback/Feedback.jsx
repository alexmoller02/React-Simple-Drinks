import { Box } from '@mui/material';
import { WarningAmber, Check } from '@mui/icons-material';
import './styles.css';

const Feedback = ({ message, isError = false }) => {
  return (
    <Box
      className="feedback-container"
      role={isError ? 'alert' : 'status'}
      style={{ backgroundColor: isError ? 'lightcoral' : 'lightgreen' }}
    >
      {isError ? <WarningAmber /> : <Check />}
      <p>{message}</p>
    </Box>
  );
};

export default Feedback;
