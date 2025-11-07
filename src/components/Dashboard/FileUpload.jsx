import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  LinearProgress,
  Box,
  Divider,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import apiService from "../../services/api";
import { useSnackbar } from "../common/SnackbarProvider";

export default function FileUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const { showMessage } = useSnackbar();

  const handleUpload = async () => {
    if (!file) return showMessage("Please select a file first!", "warning");
    setUploading(true);

    try {
      // Step 1: Get signed URL
      const presigned = await apiService.getPresignedUrl(file.name, file.type);

      // Step 2: Upload file directly to S3
      await apiService.uploadFileToS3(presigned.uploadUrl, file);

      // Step 3: Notify backend (store metadata in DynamoDB)
      await apiService.completeUpload({
        fileKey: presigned.fileKey,
        fileName: file.name,
        fileSize: file.size,      // ✅ Correct field name
        fileType: file.type,      // ✅ Correct field name
        userId: "default-user",   // ✅ Include userId so Lambda saves it
      });

      showMessage("✅ File uploaded successfully!", "success");
      setFile(null);
      onUploadSuccess?.(); // triggers dashboard refresh
    } catch (err) {
      console.error("❌ Upload error:", err);
      showMessage("❌ Upload failed!", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card
      sx={{
        mb: 4,
        borderRadius: 4,
        boxShadow: "0 6px 25px rgba(0,109,91,0.15)",
        background:
          "linear-gradient(135deg, rgba(138,43,226,0.1), rgba(0,109,91,0.12))",
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          gutterBottom
          sx={{
            background: "linear-gradient(90deg, #8A2BE2, #006D5B)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: 700,
          }}
        >
          Upload a New File
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            style={{
              flex: 1,
              border: "1px solid #ccc",
              borderRadius: 10,
              padding: "8px 12px",
              backgroundColor: "#fff",
            }}
          />

          <Button
            variant="contained"
            startIcon={<CloudUploadIcon />}
            onClick={handleUpload}
            disabled={uploading}
            sx={{
              fontWeight: 600,
              borderRadius: 3,
              px: 3,
              background: "linear-gradient(90deg, #8A2BE2, #006D5B)",
              color: "#fff",
              "&:hover": {
                background: "linear-gradient(90deg, #7b1fa2, #004d40)",
              },
            }}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </Box>

        {uploading && (
          <LinearProgress
            sx={{
              mt: 3,
              height: 6,
              borderRadius: 3,
              backgroundColor: "rgba(0,109,91,0.1)",
              "& .MuiLinearProgress-bar": {
                background: "linear-gradient(90deg, #8A2BE2, #00FF9C)",
              },
            }}
          />
        )}
      </CardContent>
    </Card>
  );
}
