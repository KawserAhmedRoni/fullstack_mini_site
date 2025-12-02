import { Request, Response } from "express";
import SiteContent from "../models/SiteContent";

export const getContent = async (req: Request, res: Response) => {
  try {
    let content = await SiteContent.findOne();
    if (!content) {
      // create default if missing
      content = await SiteContent.create({});
    }
    res.json(content);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const updateContent = async (req: Request, res: Response) => {
  try {
    let data: any = {};
    // fields from body (JSON form fields)
    if (req.body.header) data.header = JSON.parse(req.body.header);
    if (req.body.about) data.about = JSON.parse(req.body.about);
    if (req.body.footer) data.footer = JSON.parse(req.body.footer);

    // file upload (banner)
    if ((req as any).file) {
      data.banner = { image: (req as any).file.filename };
    }

    const updated = await SiteContent.findOneAndUpdate({}, data, { new: true, upsert: true });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
};
