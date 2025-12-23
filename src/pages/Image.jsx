import React from 'react';
import { Typography, Container, Paper, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginTop: theme.spacing(3),
  marginBottom: theme.spacing(3),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const Image = () => {
  return (
    <Container maxWidth="md">
      <StyledPaper elevation={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Image Component
          </Typography>
          <Typography variant="body1">
            This is the Image component.  Future versions will allow you to upload, view, and manage images.
          </Typography>
          <Typography variant="subtitle2" color="textSecondary">
            Currently, this is a placeholder.
          </Typography>
        </Box>
      </StyledPaper>
    </Container>
  );
};

export default Image;