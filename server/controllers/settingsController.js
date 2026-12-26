import ViewerSettings from "../models/ViewerSettings.js";

// Save or update viewer settings
export const saveSettings = async (req, res) => {
  try {
    const { backgroundColor, wireframe } = req.body;

    if (
      typeof backgroundColor !== "string" ||
      !/^#[0-9A-Fa-f]{6}$/.test(backgroundColor)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid background color.",
      });
    }

    if (typeof wireframe !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Wireframe must be a boolean.",
      });
    }

    const settings = await ViewerSettings.findOneAndUpdate(
      { key: "default" },
      { backgroundColor, wireframe },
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
    const settings = await ViewerSettings.findOne({ key: "default" });

    res.status(200).json({
      success: true,
      settings: settings || {
        backgroundColor: "#17181a",
        wireframe: false,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};