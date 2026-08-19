import Item from "../models/Item.js";

// GET /api/items?search=&category=&minPrice=&maxPrice=&condition=&status=&sort=&page=&limit=
export const getItems = async (req, res) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      condition,
      status = "available",
      sort = "newest",
      page = 1,
      limit = 20,
    } = req.query;

    const match = {};
    if (status) match.status = status;
    if (category) match.category = category;
    if (condition) match.condition = condition;
    if (minPrice || maxPrice) {
      match.price = {};
      if (minPrice) match.price.$gte = Number(minPrice);
      if (maxPrice) match.price.$lte = Number(maxPrice);
    }
    if (search) {
      match.$text = { $search: search };
    }

    const sortMap = {
      newest: { createdAt: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      relevance: search ? { score: { $meta: "textScore" } } : { createdAt: -1 },
    };

    const projection = search ? { score: { $meta: "textScore" } } : {};

    const pipeline = [
      { $match: match },
      { $sort: sortMap[sort] || sortMap.newest },
      { $skip: (Number(page) - 1) * Number(limit) },
      { $limit: Number(limit) },
      {
        $lookup: {
          from: "users",
          localField: "seller",
          foreignField: "_id",
          as: "seller",
        },
      },
      { $unwind: "$seller" },
      {
        $project: {
          title: 1,
          description: 1,
          price: 1,
          category: 1,
          condition: 1,
          images: 1,
          status: 1,
          location: 1,
          createdAt: 1,
          "seller._id": 1,
          "seller.name": 1,
          "seller.avatar": 1,
          ...(search ? { score: { $meta: "textScore" } } : {}),
        },
      },
    ];

    const [items, total] = await Promise.all([
      Item.aggregate(pipeline, projection),
      Item.countDocuments(match),
    ]);

    res.json({ items, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("seller", "name email avatar phone hostel");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createItem = async (req, res) => {
  try {
    const { title, description, price, category, condition, images, location } = req.body;
    const item = await Item.create({
      title,
      description,
      price,
      category,
      condition,
      images,
      location,
      seller: req.user._id,
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not your listing" });
    }
    Object.assign(item, req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not your listing" });
    }
    await item.deleteOne();
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyItems = async (req, res) => {
  const items = await Item.find({ seller: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
};
