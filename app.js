import express from "express"
import cors from "cors"
import { configDotenv } from "dotenv"
import { createClient } from "@supabase/supabase-js"

import userRouter from "./routers/userRouter.js"

configDotenv()

export const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/v1", userRouter)

const PORT = process.env.PORT || 9090
app.listen(PORT, async () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
})