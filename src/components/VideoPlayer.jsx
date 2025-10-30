import React, { useContext } from 'react';
import { Grid, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { SocketContext } from '../Context';

const StyledVideo = styled('video')(({ theme }) => ({
  width: '300px',
  maxWidth: '100%',
  borderRadius: 4,
  height: '225px', // 4:3 aspect ratio
  objectFit: 'cover',
  backgroundColor: '#000', // show black background while no frames are rendered
}));

const StyledPaper = styled(Paper)({
  padding: 8,
  border: '2px solid rgba(0,0,0,0.2)',
  margin: 8,
  width: 'fit-content',
});

const VideoPlayer = () => {
  const { name, callAccepted, myVideo, userVideo, callEnded, stream, call, remoteStream } = useContext(SocketContext);

  React.useEffect(() => {
    if (stream && myVideo.current) {
      myVideo.current.srcObject = stream;
    }
  }, [stream, myVideo]);

  return (
    <Grid container justifyContent="center" spacing={2}>
      {stream && (
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>{name || 'Me'}</Typography>
            <StyledVideo
              playsInline
              muted
              ref={myVideo}
              autoPlay
              style={{ backgroundColor: '#000' }}
            />
          </StyledPaper>
        </Grid>
      )}

      {callAccepted && !callEnded && (
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>{call?.name || 'Caller'}</Typography>
            {/* If remoteStream is present we render the video (srcObject is set in context), otherwise a black box will be visible */}
            <StyledVideo playsInline ref={userVideo} autoPlay />
          </StyledPaper>
        </Grid>
      )}
    </Grid>
  );
};

export default VideoPlayer;
