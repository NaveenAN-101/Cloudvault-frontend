import React from "react";
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Fade,
  Backdrop,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function FilePreviewModal({ open, onClose, file }) {
  if (!file) return null;

  const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(file.fileName);
  const isPDF = /\.pdf$/i.test(file.fileName);

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      BackdropComponent={Backdrop}
      BackdropProps={{
        timeout: 300,
        sx: {
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(0,0,0,0.4)",
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", md: "60%" },
            bgcolor: "rgba(255,255,255,0.15)",
            borderRadius: 4,
            p: 3,
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.3)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.3)",
            textAlign: "center",
          }}
        >
          <IconButton
            onClick={onClose}
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              color: "white",
            }}
          >
            <CloseIcon />
          </IconButton>

          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#fff",
              mb: 3,
              background: "linear-gradient(90deg,#7f00ff,#00ff9c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {file.fileName}
          </Typography>

          <Box
            sx={{
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: 3,
              overflow: "hidden",
              maxHeight: "70vh",
            }}
          >
            {isImage ? (
              <img
                src={file.previewURL}
                alt={file.fileName}
                style={{ width: "100%", height: "auto" }}
              />
            ) : isPDF ? (
              <iframe
                src={file.previewURL}
                title="PDF Preview"
                style={{
                  width: "100%",
                  height: "70vh",
                  border: "none",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <Typography color="#fff" sx={{ p: 3 }}>
                Preview not available for this file type.
              </Typography>
            )}
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
}
