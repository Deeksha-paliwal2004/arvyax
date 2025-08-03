import express from "express";
import { Session } from "../models/Session.js"; 
import { authMiddleware } from "../middleware/auth.js";
const router = express.Router();

router.get("/sessions", async (req, res) => {
  try {
    const sessions = await Session.find({ status: "published" }).sort({ created_at: -1 });
    res.json({ success: true, data: sessions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
 
 router.get("/my-sessions", authMiddleware, async (req, res) => {
  try {
    const sessions = await Session.find({ user_id: req.user.id }).sort({ updated_at: -1 });
    res.json({ success: true, data: sessions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

 

router.get("/my-sessions/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, error: "Invalid session ID" });
    }

    const session = await Session.findOne({ _id: req.params.id, user_id: req.user.id });
    if (!session) {
      return res.status(404).json({ success: false, error: "Session not found" });
    }

    res.json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post("/my-sessions/save-draft", authMiddleware, async (req, res) => {
  try {
    const { id, title, tags, json_file_url } = req.body;

    if (!title || !json_file_url) {
      return res.status(400).json({
        success: false,
        error: "Title and JSON file URL are required",
      });
    }

    let session;
    if (id) {
      session = await Session.findOneAndUpdate(
        { _id: id, user_id: req.user.id },
        { title, tags, json_file_url, status: "draft" },
        { new: true }
      );

      if (!session) {
        return res.status(404).json({ success: false, error: "Session not found or not yours" });
      }
    } else {
      session = await Session.create({
        title,
        tags,
        json_file_url,
        status: "draft",
        user_id: req.user.id,
      });
    }

    res.json({ success: true, message: "Draft saved", data: session });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post("/my-sessions/publish", authMiddleware, async (req, res) => {
  try {
    const { id, title, tags, json_file_url } = req.body;

    if (!title || !json_file_url) {
      return res.status(400).json({
        success: false,
        error: "Title and JSON file URL are required",
      });
    }

    let session;
    if (id) {
      session = await Session.findOneAndUpdate(
        { _id: id, user_id: req.user.id },
        { title, tags, json_file_url, status: "published" },
        { new: true }
      );

      if (!session) {
        return res.status(404).json({ success: false, error: "Session not found or not yours" });
      }
    } else {
      session = await Session.create({
        title,
        tags,
        json_file_url,
        status: "published",
        user_id: req.user.id,
      });
    }

    res.json({ success: true, message: "Session published", data: session });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
