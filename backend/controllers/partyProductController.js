// ============================================================
// AI PARTY PRODUCT FACTORY
// DEMO PARTY PRODUCT CONTROLLER
// ============================================================
//
// REQUEST 1 -> IMAGE 1
// REQUEST 2 -> IMAGE 2
// REQUEST 3 -> IMAGE 1
// REQUEST 4 -> IMAGE 2
//
// NO AI API CALLS
// NO REPLICATE
// NO DEEPSEEK
//
// SAVES PRODUCTS IN MONGODB
// ============================================================

const fs = require("fs/promises");
const path = require("path");
const mongoose = require("mongoose");

const PartyProduct = require("../models/PartyProduct");

// ============================================================
// CONFIGURATION
// ============================================================

const PUBLIC_DIR = path.join(__dirname, "..", "public");

const DEMO_IMAGES = [
  {
    url: "/demo/image1.png",
    filename: "image1.png",
  },
  {
    url: "/demo/image2.png",
    filename: "image2.png",
  },
];

const DEMO_COUNTER_COLLECTION = "party_product_demo_counters";

// ============================================================
// HELPERS
// ============================================================

function getUserId(req) {
  return req.user?.id || req.user?._id || null;
}

function safeFilename(value) {
  return String(value || "party-product")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100);
}

function getAspectRatio(ratio) {
  const ratios = {
    "1:1": "square",
    "5:7": "portrait",
    "7:5": "wide",
    "2:3": "portrait",
    "3:2": "wide",
    "4:5": "portrait",
    "5:4": "wide",
    "16:9": "wide",
    "9:16": "portrait",
  };

  return ratios[ratio] || "square";
}

// ============================================================
// GET NEXT DEMO IMAGE
// PERSISTS REQUEST ORDER IN MONGODB
// ============================================================

async function getNextDemoImage() {
  const collection = mongoose.connection.collection(
    DEMO_COUNTER_COLLECTION
  );

  const result = await collection.findOneAndUpdate(
    { _id: "global_party_product_demo" },
    {
      $inc: { requestCount: 1 },
    },
    {
      upsert: true,
      returnDocument: "after",
    }
  );

  // Supports MongoDB driver return formats.
  const document = result?.value || result;

  const requestCount = Number(document?.requestCount);

  if (!Number.isInteger(requestCount) || requestCount < 1) {
    throw new Error("Unable to determine demo request number");
  }

  const index = (requestCount - 1) % DEMO_IMAGES.length;

  return {
    ...DEMO_IMAGES[index],
    requestCount,
  };
}

// ============================================================
// CHECK DEMO IMAGE EXISTS
// ============================================================

async function getDemoImageInfo(image) {
  const filename = path.basename(image.filename);

  const absolutePath = path.join(
    PUBLIC_DIR,
    "demo",
    filename
  );

  const stat = await fs.stat(absolutePath);

  if (!stat.isFile()) {
    throw new Error(`Demo image is not a file: ${filename}`);
  }

  return {
    url: image.url,
    filename,
    mimeType: "image/png",
    sizeBytes: stat.size,
  };
}

// ============================================================
// GENERATE PARTY PRODUCT
// POST /api/party-products/generate
// ============================================================

exports.generate = async (req, res) => {
  const startedAt = Date.now();

  try {
    // --------------------------------------------------------
    // AUTHENTICATION
    // --------------------------------------------------------

    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // --------------------------------------------------------
    // RECEIVE FRONTEND REQUEST
    // --------------------------------------------------------

    const {
      category,
      productType,
      designStyle = "Modern",
      formData = {},
      outputFormat = "Image",
    } = req.body || {};

    // --------------------------------------------------------
    // VALIDATION
    // --------------------------------------------------------

    if (!category || !productType) {
      return res.status(400).json({
        success: false,
        message: "Category and product type are required",
      });
    }

    if (
      !formData ||
      typeof formData !== "object" ||
      Array.isArray(formData)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid form data",
      });
    }

    // --------------------------------------------------------
    // DEMO IMAGE SELECTION
    // --------------------------------------------------------

    // No AI API is called here.

    const demoImage = await getNextDemoImage();

    const imageInfo = await getDemoImageInfo(demoImage);

    console.log(
      `DEMO REQUEST #${demoImage.requestCount}`
    );

    console.log(
      `Returning demo image: ${imageInfo.url}`
    );

    // --------------------------------------------------------
    // PRODUCT SETTINGS
    // --------------------------------------------------------

    const ratioLabel = formData.ratio || "1:1";

    const aspectRatio = getAspectRatio(ratioLabel);

    // Demo always returns an image, regardless of requested format.
    // This avoids creating PDFs or contacting any AI service.

    // --------------------------------------------------------
    // SAVE PRODUCT IN MONGODB
    // --------------------------------------------------------

    const record = await PartyProduct.create({
      userId,

      category,

      productType,

      designStyle,

      aspectRatio,

      formData: {
        ...formData,
        ratio: ratioLabel,
      },

      status: "completed",

      outputFormat: "Image",

      imageUrl: imageInfo.url,

      thumbnailUrl: imageInfo.url,

      imageMimeType: imageInfo.mimeType,

      imageSizeBytes: imageInfo.sizeBytes,

      aiPrompt: "DEMO MODE - NO AI GENERATION",
    });

    console.log(
      "Demo product saved in MongoDB:",
      record._id
    );

    // --------------------------------------------------------
    // RETURN EXISTING FRONTEND RESPONSE FORMAT
    // --------------------------------------------------------

    return res.json({
      success: true,

      data: {
        id: record._id,

        type: "image",

        outputFormat: "Image",

        url: imageInfo.url,

        thumbnailUrl: imageInfo.url,

        filename: `${safeFilename(productType)}.png`,

        mimeType: imageInfo.mimeType,

        prompt: "DEMO MODE",

        durationMs: Date.now() - startedAt,
      },
    });

  } catch (error) {
    console.error(
      "Demo Party Product Generation Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message || "Demo generation failed",
    });
  }
};

// ============================================================
// LIST MY PRODUCTS
// GET /api/party-products
// ============================================================

exports.listMine = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const items = await PartyProduct.find({
      userId,
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    return res.json({
      success: true,
      data: items,
    });

  } catch (error) {
    console.error(
      "List Party Products Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================================
// GET SINGLE PRODUCT
// GET /api/party-products/:id
// ============================================================

exports.getOne = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const item = await PartyProduct.findOne({
      _id: req.params.id,
      userId,
    }).lean();

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.json({
      success: true,
      data: item,
    });

  } catch (error) {
    console.error(
      "Get Party Product Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================================
// DELETE PARTY PRODUCT
// DELETE /api/party-products/:id
// ============================================================

exports.remove = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const item = await PartyProduct.findOne({
      _id: req.params.id,
      userId,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Delete the MongoDB record only.
    // Keep shared demo images on disk.

    await PartyProduct.deleteOne({
      _id: item._id,
      userId,
    });

    return res.json({
      success: true,
      message: "Party product deleted successfully",
    });

  } catch (error) {
    console.error(
      "Delete Party Product Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================================
// PRODUCT STATS
// GET /api/party-products/stats
// ============================================================

exports.getStats = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const [totalProducts, aiGenerations] =
      await Promise.all([
        PartyProduct.countDocuments({ userId }),

        PartyProduct.countDocuments({
          userId,
          status: "completed",
        }),
      ]);

    const agg = await PartyProduct.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(
            String(userId)
          ),
        },
      },
      {
        $group: {
          _id: null,

          totalDownloads: {
            $sum: {
              $ifNull: ["$downloads", 0],
            },
          },

          favorites: {
            $sum: {
              $cond: ["$isFavorite", 1, 0],
            },
          },
        },
      },
    ]);

    const aggData = agg[0] || {};

    return res.json({
      success: true,

      data: {
        totalProducts,

        aiGenerations,

        totalDownloads:
          aggData.totalDownloads || 0,

        favorites:
          aggData.favorites || 0,
      },
    });

  } catch (error) {
    console.error("getStats error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================================
// END OF DEMO CONTROLLER
// ============================================================
