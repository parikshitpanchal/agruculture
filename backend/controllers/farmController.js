import Farm from "../models/Farm.js";


export const addFarm = async (req, res) => {
  try {
    const {
      farm_name,
      total_area,
      area_unit,
      soil_type,
      water_source,
    } = req.body;

    const farm = await Farm.create({
      farmer_id: req.farmer._id,
      farm_name,
      total_area,
      area_unit,
      soil_type,
      water_source,
    });

    res.status(201).json({
      message: "Farm added successfully",
      farm,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getMyFarms = async (req, res) => {
  try {
    const farms = await Farm.find({
      farmer_id: req.farmer._id,
    });

    res.status(200).json({
      count: farms.length,
      farms,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const updateFarm = async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id);

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    if (farm.farmer_id.toString() !== req.farmer._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    const updatedFarm = await Farm.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Farm updated successfully",
      updatedFarm,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const deleteFarm = async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id);

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found"
      });
    }

    if (farm.farmer_id.toString() !== req.farmer._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await Farm.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Farm deleted successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getFarmById = async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id);

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    res.json(farm);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const searchFarms = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const farms = await Farm.find({
      farmer_id: req.farmer._id,
      farm_name: {
        $regex: keyword,
        $options: "i",
      },
    });

    res.json(farms);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};