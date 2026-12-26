import mongoose from "mongoose";

const viewerSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "default",
      unique: true,
    },
    backgroundColor: {
      type: String,
      default: "#17181a",
      match: /^#[0-9A-Fa-f]{6}$/,
    },
    wireframe: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const ViewerSettings = mongoose.model(
  "ViewerSettings",
  viewerSettingsSchema
);

export default ViewerSettings;