import express from "express"
import { CORS_ORIGIN, PORT } from "./config/serverConfig.js";
import cors from "cors"
import connectToDB from "./config/dbConfig.js";
import apiRouter from "./router/v1/apiRouter.js"
import { errorMiddleware } from "./middleware/errorMiddleware.js";
const app = express();
connectToDB()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
const corsOperation = {
    origin: CORS_ORIGIN,
    credentials: true
}
app.use(cors(corsOperation))

app.get('/', (req, res) => {
    console.log("first")
    return res.json({
        message: "jagan",
        success: "true"
    })
})
app.use("/api", apiRouter)
app.use(errorMiddleware)
app.listen(PORT, () => {
    console.log("server started at 69")
});