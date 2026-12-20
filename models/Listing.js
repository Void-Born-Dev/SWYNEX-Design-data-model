import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
    listing_id: {
        type: String,
        required: [true, "listing_id is required"],
        unique: true,
        match: [/^LISTING-\d{4}$/, 'listing_id must look like LISTING-0001']
    },
    provider: {
        type: String,
        required: [true, "provider is required"],
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: {
            values: ["Electronics","Home","Office","Accessories"],
            message: "category must be Electronics, Home, Office or Accessories"
        }
    },
    price: {
        type: Number,
        required: [true, "price is required"],
        min: [0, "Price cannot be negative"]
    },
    status: {
        type: String,
        required: true,
        enum: ["open","pending","closed"]
    }
})

export const Listing = mongoose.model("Listing",listingSchema)