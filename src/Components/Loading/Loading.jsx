import React from 'react';
import { CircularProgress } from '@mui/material';

const Loading = () => {
  return (
    <CircularProgress
      size={60}
      thickness={4}
      sx={{
        color: '#61fb8f',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    />
  )
}

export default Loading