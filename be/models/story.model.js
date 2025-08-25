import {model, Schema, Types} from "mongoose";


const storiesSchema = new Schema(
{
        userId: { type: Types.ObjectId, required: true },
        title: { type: String, required: true},
        content: { type: String, default: '' },
        order: { type: Number, index: true, default: 0 },
        pinned: { type: Boolean, default: false }
    },
    {
        timestamps: true
    }
)

storiesSchema.index({userId: 1, pinned: -1, order: 1, updatedAt: -1 })

export default model('Story', storiesSchema)