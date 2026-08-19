import Transaction from "../models/Transaction.js";
import Item from "../models/Item.js";

// Buyer requests to buy an item
export const requestPurchase = async (req, res) => {
  try {
    const item = await Item.findById(req.body.itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.status !== "available") return res.status(400).json({ message: "Item not available" });
    if (item.seller.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot buy your own item" });
    }

    const tx = await Transaction.create({
      item: item._id,
      buyer: req.user._id,
      seller: item.seller,
      priceAtSale: item.price,
      status: "requested",
    });

    item.status = "reserved";
    await item.save();

    res.status(201).json(tx);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Seller confirms / completes / cancels
export const updateTransactionStatus = async (req, res) => {
  try {
    const { status } = req.body; // confirmed | completed | cancelled
    const tx = await Transaction.findById(req.params.id);
    if (!tx) return res.status(404).json({ message: "Transaction not found" });

    if (tx.seller.toString() !== req.user._id.toString() && tx.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not part of this transaction" });
    }

    tx.status = status;
    await tx.save();

    if (status === "completed") {
      await Item.findByIdAndUpdate(tx.item, { status: "sold" });
    } else if (status === "cancelled") {
      await Item.findByIdAndUpdate(tx.item, { status: "available" });
    }

    res.json(tx);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Automated transaction history for logged in user (as buyer or seller)
export const getMyTransactions = async (req, res) => {
  const txs = await Transaction.find({
    $or: [{ buyer: req.user._id }, { seller: req.user._id }],
  })
    .populate("item", "title price images")
    .populate("buyer", "name email")
    .populate("seller", "name email")
    .sort({ createdAt: -1 });

  res.json(txs);
};
