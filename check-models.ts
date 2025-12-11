// Chạy file này bằng lệnh: npx ts-node check-models.ts
// Hoặc nếu là js: node check-models.js

const axios = require("axios");
require("dotenv").config({ path: ".env.local" });

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ Lỗi: Không tìm thấy GEMINI_API_KEY trong biến môi trường.");
  process.exit(1);
}

async function listModels() {
  try {
    console.log("🔄 Đang kết nối tới Google API để lấy danh sách model...");
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    const response = await axios.get(url);
    const models = response.data.models;

    console.log("\n✅ DANH SÁCH CÁC MODEL KHẢ DỤNG CHO KEY CỦA BẠN:");
    console.log("------------------------------------------------");
    models.forEach((m: any) => {
      // Chỉ hiện các model hỗ trợ generateContent
      if (m.supportedGenerationMethods.includes("generateContent")) {
        console.log(`- Tên: ${m.name}`); // Kết quả sẽ có dạng models/gemini-1.5-flash
        console.log(`  Mô tả: ${m.displayName}`);
        console.log("------------------------------------------------");
      }
    });
  } catch (error: any) {
    console.error(
      "❌ Lỗi khi lấy danh sách model:",
      error.response?.data || error.message
    );
  }
}

listModels();
