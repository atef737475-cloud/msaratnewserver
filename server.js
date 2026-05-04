import dotenv from "dotenv";
dotenv.config();

console.log("API KEY:", process.env.RETELL_API_KEY);

import express from "express";
import cors from "cors";
import Retell from "retell-sdk";

const app = express();
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is working 🚀");
});

const retellClient = new Retell({
  apiKey: process.env.RETELL_API_KEY,
});

app.post("/create-web-call", async (req, res) => {
  try {
    const { agentId } = req.body;

    const webCallResponse = await retellClient.call.createWebCall({
      agent_id: agentId || process.env.RETELL_AGENT_ID,
    });

    res.json({ accessToken: webCallResponse.access_token });
  } catch (error) {
    console.error("Error creating web call:", error);
    res.status(500).json({ error: "Failed to create web call" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Retell backend running on http://localhost:${PORT}`);
});