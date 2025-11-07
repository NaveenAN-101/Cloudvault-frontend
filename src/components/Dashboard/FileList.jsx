import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  LinearProgress,
  Divider,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ShareIcon from "@mui/icons-material/Share";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import apiService from "../../services/api";
import { useSnackbar } from "../common/SnackbarProvider";

export default function FileList() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showMessage } = useSnackbar();

  const userId = "default-user"; // replace with real auth context later

  // === Fetch user files ===
  const fetchFiles = async () => {
    setLoading(true);
    try {
      const data = await apiService.listFiles(userId);
      if (data?.success && Array.isArray(data.files)) {
        setFiles(
          data.files.sort(
            (a, b) => new Date(b.uploadDate) - new Date(a.uploadDate)
          )
        );
      }
    } catch (err) {
      console.error("❌ Error fetching files:", err);
      showMessage("Failed to load files!", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // === Action handlers ===

  const handleView = async (fileId) => {
    try {
      const res = await apiService.shareFile(fileId);
      if (res?.shareUrl) {
        // open file in a new tab for viewing
        window.open(res.shareUrl, "_blank", "noopener,noreferrer");
      } else {
        showMessage("Failed to generate view link.", "warning");
      }
    } catch (err) {
      console.error("❌ View error:", err);
      showMessage("Unable to open file!", "error");
    }
  };

  const handleDownload = async (fileId, fileName) => {
    try {
      const res = await apiService.shareFile(fileId);
      if (res?.shareUrl) {
        const safeName = fileName.includes("/")
          ? fileName.split("/").pop()
          : fileName;

        // fetch blob from signed URL to force download
        const response = await fetch(res.shareUrl);
        if (!response.ok) throw new Error("Failed to fetch file from S3");

        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = safeName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(blobUrl);
        showMessage("⬇️ Download started!", "success");
      } else {
        showMessage("Download link not found!", "warning");
      }
    } catch (err) {
      console.error("❌ Download error:", err);
      showMessage("Failed to download file!", "error");
    }
  };

  const handleShare = async (fileId) => {
    try {
      const res = await apiService.shareFile(fileId);
      if (res?.shareUrl) {
        await navigator.clipboard.writeText(res.shareUrl);
        showMessage("🔗 Share link copied to clipboard!", "success");
      } else {
        showMessage("No share URL returned.", "warning");
      }
    } catch (err) {
      console.error("❌ Share error:", err);
      showMessage("Failed to generate share link!", "error");
    }
  };

  const handleDelete = async (fileId) => {
    if (!window.confirm("Delete this file permanently?")) return;
    try {
      await apiService.deleteFile(fileId);
      showMessage("🗑️ File deleted successfully!", "success");
      fetchFiles();
    } catch (err) {
      console.error("❌ Delete error:", err);
      showMessage("Delete failed!", "error");
    }
  };

  // === Render ===
  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: "0 6px 25px rgba(0,109,91,0.15)",
        background:
          "linear-gradient(135deg, rgba(138,43,226,0.1), rgba(0,109,91,0.12))",
        mt: 4,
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
          Your Files
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {loading && <LinearProgress sx={{ mb: 2 }} />}

        {files.length === 0 && !loading ? (
          <Typography variant="body2" align="center" sx={{ color: "#555" }}>
            No files uploaded yet.
          </Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><b>File Name</b></TableCell>
                  <TableCell><b>Size</b></TableCell>
                  <TableCell><b>Type</b></TableCell>
                  <TableCell><b>Uploaded On</b></TableCell>
                  <TableCell align="center"><b>Actions</b></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {files.map((f) => (
                  <TableRow key={f.fileId}>
                    <TableCell>{f.fileName}</TableCell>
                    <TableCell>{(f.fileSize / 1024).toFixed(2)} KB</TableCell>
                    <TableCell>{f.fileType}</TableCell>
                    <TableCell>
                      {new Date(f.uploadDate).toLocaleString()}
                    </TableCell>
                    <TableCell align="center">
                      {/* 👁️ View */}
                      <Tooltip title="View">
                        <IconButton onClick={() => handleView(f.fileId)}>
                          <VisibilityIcon sx={{ color: "#1976d2" }} />
                        </IconButton>
                      </Tooltip>

                      {/* ⬇️ Download */}
                      <Tooltip title="Download">
                        <IconButton
                          onClick={() => handleDownload(f.fileId, f.fileName)}
                        >
                          <DownloadIcon sx={{ color: "#8A2BE2" }} />
                        </IconButton>
                      </Tooltip>

                      {/* 🔗 Share */}
                      <Tooltip title="Share">
                        <IconButton onClick={() => handleShare(f.fileId)}>
                          <ShareIcon sx={{ color: "#00a676" }} />
                        </IconButton>
                      </Tooltip>

                      {/* 🗑️ Delete */}
                      <Tooltip title="Delete">
                        <IconButton onClick={() => handleDelete(f.fileId)}>
                          <DeleteIcon color="error" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
}
