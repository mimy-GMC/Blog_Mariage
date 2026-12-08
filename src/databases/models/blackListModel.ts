import mongoose from "mongoose";
import { BlackListSchema } from "../schemas/blackListSchema";

export const BlackListModel = mongoose.model('BlackList', BlackListSchema);