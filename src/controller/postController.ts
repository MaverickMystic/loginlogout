import type{ Request, Response } from "express"
import Post from "../models/post.ts"

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, document, html } = req.body

    if (!title || !document || !html) {
      return res.status(400).json({
        success: false,
        message: "title, document and html are required",
      })
    }

    const post = await Post.create({
      title,
      document,
      html,
    })

    return res.status(201).json({
      success: true,
      post,
    })
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}