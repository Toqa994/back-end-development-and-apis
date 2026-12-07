
import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

function getTimestamp(date) {
  const parsedDate =
    date === undefined
      ? new Date()
      : /^\d+$/.test(date)
        ? new Date(Number(date))
        : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return { error: "Invalid Date" };
  }

  return {
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString()
  };
}

app.get("/api", (_req, res) => {
  res.json(getTimestamp());
});

app.get("/api/:date", (req, res) => {
  res.json(getTimestamp(req.params.date));
});

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
