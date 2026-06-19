const express = require("express");
const cors = require("cors");
const translate = require("@vitalets/google-translate-api");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/translate", async (req, res) => {
    try {
        const { text, target } = req.body;

        const result = await translate.translate(text, {
            to: target
        });

        res.json({
            translatedText: result.text
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Translation failed"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});