
import ViewerSettings from "../models/ViewerSettings.js";

// Save or update viewer settings
export const saveSettings = async (req, res) => {
  try {
    const {
      backgroundColor,
      wireframe,
      modelUrl,
      fileName,
    } = req.body;

    // Validate background color
    if (
      typeof backgroundColor !== "string" ||
      !/^#[0-9A-Fa-f]{6}$/.test(backgroundColor)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid background color.",
      });
    }

    // Validate wireframe
    if (typeof wireframe !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Wireframe must be a boolean.",
      });
    }

    // Validate model information
    if (
      typeof modelUrl !== "string" ||
      !modelUrl.trim() ||
      typeof fileName !== "string" ||
      !fileName.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid model URL and filename are required.",
      });
    }

    const settings = await ViewerSettings.findOneAndUpdate(
      { key: "default" },
      {
        backgroundColor,
        wireframe,
        modelUrl,
        fileName,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Viewer settings saved successfully.",
      settings,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Fetch saved viewer settings
export const getSettings = async (req, res) => {
  try {
    const settings = await ViewerSettings.findOne({
      key: "default",
    });

    res.status(200).json({
      success: true,
      settings: settings || {
        backgroundColor: "#17181a",
        wireframe: false,
        modelUrl: "/models/DamagedHelmet.glb",
        fileName: "DamagedHelmet.glb",
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
