import React, { useState, useContext, useEffect } from 'react';
import {
  Button,
  TextField,
  Grid,
  Typography,
  Container,
  Paper,
  Box,
} from '@mui/material';
import { Assignment, Phone, PhoneDisabled } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { SocketContext } from '../Context';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  background: 'linear-gradient(135deg, #f9f9fb, #eef1f4)',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  marginTop: theme.spacing(2),
  width: '600px',
  marginInline: 'auto',
  display: 'flex',
  flexDirection: 'column',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: 8,
  textTransform: 'none',
  fontWeight: 500,
  padding: theme.spacing(0.8),
  fontSize: '0.875rem',
}));

const Options = ({ children }) => {
  const { me, callAccepted, name, setName, callEnded, leaveCall, callUser } =
    useContext(SocketContext);
  const [idToCall, setIdToCall] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // Log ID whenever it changes
  useEffect(() => {
    if (me) {
      console.log('Current Socket ID:', me);
    }
  }, [me]);

  const handleCopyClick = async () => {
    if (!me) return;
    try {
      await navigator.clipboard.writeText(me);
      console.log('Copying ID:', me);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Container maxWidth="sm">
      <StyledPaper elevation={3}>
        <Typography
          variant="h6"
          align="center"
          sx={{ mb: 2, fontWeight: 600, color: '#2c3e50', fontSize: '1.1rem' }}
        >
          Call Controls
        </Typography>

        <Grid
          container
          spacing={2}
          sx={{
            flexWrap: 'nowrap',
            '& .MuiGrid-item': {
              width: '50%',
              flexShrink: 0
            }
          }}
        >
          {/* Account Info */}
          <Grid item>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#555' }}>
              Account Info
            </Typography>
            <TextField
              label="Name"
              size="small"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                width: '100%'
              }}
            />

            <Box sx={{ mt: 1, mb: 1 }}>
              <StyledButton
                variant="contained"
                color={isCopied ? "success" : "primary"}
                fullWidth
                size="small"
                startIcon={<Assignment />}
                onClick={handleCopyClick}
                disabled={!me}
              >
                {isCopied ? 'Copied!' : 'Copy ID'}
              </StyledButton>
            </Box>
          </Grid>

          {/* Call Section */}
          <Grid item>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#555' }}>
              Make a Call
            </Typography>
            <TextField
              label="ID to Call"
              size="small"
              value={idToCall}
              onChange={(e) => setIdToCall(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
            />

            {callAccepted && !callEnded ? (
              <StyledButton
                variant="contained"
                color="error"
                size="small"
                startIcon={<PhoneDisabled />}
                fullWidth
                onClick={leaveCall}
                sx={{ mt: 1 }}
              >
                End
              </StyledButton>
            ) : (
              <StyledButton
                variant="contained"
                color="success"
                size="small"
                startIcon={<Phone />}
                fullWidth
                onClick={() => callUser(idToCall)}
                sx={{ mt: 1 }}
              >
                Call
              </StyledButton>
            )}
          </Grid>
        </Grid>

        <Box mt={2} sx={{ borderTop: '1px solid rgba(0,0,0,0.1)', pt: 1 }}>{children}</Box>
      </StyledPaper>
    </Container>
  );
};

export default Options;
