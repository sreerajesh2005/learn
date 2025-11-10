import Item from "../models/itemModel.js";

export const getItems = async (req, res) => {
  const items = await Item.find({ userId: req.user });
  res.json(items);
};

export const createItem = async (req, res) => {
  const item = await Item.create({ ...req.body, userId: req.user });
  res.json(item);
};

export const updateItem = async (req, res) => {
  const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

export const deleteItem = async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
