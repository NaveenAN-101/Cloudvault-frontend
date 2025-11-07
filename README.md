---
# 🗄️ CloudVault – Secure Personal Document Storage & Sharing Platform

CloudVault is a **serverless cloud-based file management platform** that allows users to securely upload, store, share, view, and manage their personal documents — powered entirely by **AWS services** and a **React (Vite + MUI)** frontend.
---

## 🚀 Features

✅ **Upload Files** – Upload any file directly to AWS S3 using presigned URLs.
✅ **View Files** – Preview documents, images, and PDFs in a new browser tab.
✅ **Download Files** – Force secure downloads using temporary signed links.
✅ **Share Files** – Instantly generate shareable URLs that expire automatically.
✅ **Delete Files** – Remove files from both S3 and DynamoDB with one click.
✅ **Responsive Dashboard** – Built with Material UI for a smooth, modern UX.
✅ **Serverless Architecture** – Fast, scalable, and pay-per-use via AWS Lambda + API Gateway.

---

## ⚙️ Tech Stack

| Layer        | Technology                                   |
| ------------ | -------------------------------------------- |
| **Frontend** | React (Vite), Material UI, JavaScript        |
| **Backend**  | AWS Lambda (Node.js), API Gateway            |
| **Database** | DynamoDB                                     |
| **Storage**  | Amazon S3                                    |
| **Hosting**  | AWS Amplify (Frontend), AWS Lambda (Backend) |

---

## 🏗️ Project Structure

```
cloudvault-frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── FileUpload.jsx
│   │   │   ├── FileList.jsx
│   │   ├── common/
│   │       ├── SnackbarProvider.jsx
│   ├── services/
│   │   ├── api.js
│   ├── App.jsx
│   ├── main.jsx
├── public/
├── .env                  # Contains VITE_API_BASE_URL
├── package.json
├── vite.config.js
└── README.md
```

---

## 🧩 Environment Variables

Create a `.env` file in the project root:

```bash
VITE_API_BASE_URL=//API_BASE_URL
# API_BASE_URL looks like https://API_ID.execute-api.REGION.amazonaws.com/prod
# 'API_ID' can be fetched from API-gateway and 'REGION' is the AWS region you're currently working on.
```

> ⚠️ Never commit `.env` to GitHub.
> AWS Amplify users can add this variable under **App Settings → Environment Variables**.

---

## 🖥️ Local Development

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Run locally

```bash
npm run dev
```

Your app will be available at [http://localhost:5173](http://localhost:5173).

---

## 🌍 Deployment (AWS Amplify)

CloudVault is optimized for **AWS Amplify Hosting**.

### Deploy Steps:

1. Push your project to GitHub
2. Open [AWS Amplify Console](https://console.aws.amazon.com/amplify/home)
3. Choose **Host Web App → Connect GitHub**
4. Select your repo and branch (`main`)
5. Add environment variable:

   ```
   VITE_API_BASE_URL = //API_BASE_URL
   ```

6. Save and deploy 🚀

Amplify automatically builds, deploys, and hosts your app globally with HTTPS and CI/CD.

---

## 🧠 Backend Integration (AWS Lambda APIs)

| Function                         | Description                      | Endpoint               |
| -------------------------------- | -------------------------------- | ---------------------- |
| `cloudvault-generate-upload-url` | Generate presigned S3 upload URL | `/generate-upload-url` |
| `cloudvault-complete-upload`     | Store file metadata in DynamoDB  | `/files/complete`      |
| `cloudvault-list-files`          | Fetch user’s files               | `/files?userId=<user>` |
| `cloudvault-share-file`          | Generate signed download link    | `/share`               |
| `cloudvault-delete-file`         | Delete file from S3 and DynamoDB | `/files/{proxy+}`      |

All routes are served via
`//API_BASE_URL`

---

## 🔒 Security Notes

- Uses **temporary AWS signed URLs** — no public S3 exposure.
- Each API request validated by **API Gateway** and AWS IAM policies.
- Designed for future integration with **AWS Cognito** (per-user storage isolation).

---

## 🧑‍💻 Authors

**Naveen AN**
📍 VIT Chennai
🎓 Computer Engineering Student
💼 Developer – CloudVault Project

**Sridhar S**
📍 VIT Chennai
🎓 Computer Engineering Student
💼 Developer – CloudVault Project

---

## 💬 Acknowledgements

Built using:

- AWS Amplify
- AWS Lambda
- Amazon S3
- DynamoDB
- React + Vite + Material UI

---
