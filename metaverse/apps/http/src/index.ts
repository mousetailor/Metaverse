import express from "express";
import { router as v1 } from "./routes/v1";
import { client } from "@repo/db/client";

const app = express();
app.use(express.json())


// app.use((req, res, next) => {
//   console.log("->", req.method, req.originalUrl);
//   res.on("finish", () => console.log("<-", res.statusCode, req.originalUrl));
//   next();
// });

app.use("/api/v1", v1);
app.listen(process.env.PORT || 3000);


