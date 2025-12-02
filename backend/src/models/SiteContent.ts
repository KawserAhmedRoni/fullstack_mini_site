import mongoose from "mongoose";

const siteSchema = new mongoose.Schema({
  header: {
    logoText: { type: String, default: "MySite" },
    menu: { type: [String], default: ["Home","About","Contact"] }
  },
  banner: {
    image: { type: String, default: "" }
  },
  about: {
    title: { type: String, default: "About Title" },
    text: { type: String, default: "About text goes here." },
    buttonText: { type: String, default: "About More" }
  },
  footer: {
    copyright: { type: String, default: "© 2025 Your Name" }
  }
});

export default mongoose.model("SiteContent", siteSchema);
