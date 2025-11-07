// src/services/api.js
const API_BASE = import.meta.env.VITE_API_BASE_URL;

const headers = { "Content-Type": "application/json" };

const apiService = {
  // Step 1: Get a pre-signed URL for S3 upload
  async getPresignedUrl(fileName, fileType) {
    // Normalize filename to remove spaces
    const safeName = fileName.replace(/\s+/g, "_");

    const res = await fetch(`${API_BASE}/generate-upload-url`, {
      method: "POST",
      headers,
      body: JSON.stringify({ fileName: safeName, fileType }),
    });

    if (!res.ok) throw new Error("Failed to get upload URL");
    return res.json();
  },

  // Step 2: Upload file to S3 using the signed URL
  async uploadFileToS3(uploadUrl, file) {
    try {
      // ✅ Do NOT encode the URL — AWS already encodes it
      const res = await fetch(uploadUrl, {
        method: "PUT",
        body: file,
        mode: "cors",
        headers: {
          "Content-Type": file.type || "application/octet-stream",
        },
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("S3 upload failed:", res.status, res.statusText, text);
        throw new Error("S3 upload failed");
      }

      console.log("✅ S3 upload success:", res.status);
      return true;
    } catch (err) {
      console.error("❌ Upload error:", err);
      throw err;
    }
  },

  // Step 3: Notify backend upload completion
  async completeUpload(metadata) {
    const res = await fetch(`${API_BASE}/files/complete`, {
      method: "POST",
      headers,
      body: JSON.stringify(metadata),
    });

    if (!res.ok) throw new Error("Failed to complete upload");
    return res.json();
  },

  // Step 4: Get list of uploaded files
  async listFiles(userId) {
    const res = await fetch(`${API_BASE}/files?userId=${userId}`);
    return res.json();
  },

  // Step 5: Delete a file
  async deleteFile(fileId) {
    const res = await fetch(`${API_BASE}/files/${fileId}`, { method: "DELETE" });
    return res.json();
  },

  // Step 6: Generate temporary share/preview link
  async shareFile(fileId, expiresInHours = 1, password = null) {
    const res = await fetch(`${API_BASE}/share`, {
      method: "POST",
      headers,
      body: JSON.stringify({ fileId, expiresInHours, password }),
    });
    return res.json();
  },
};

export default apiService;
