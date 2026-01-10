const express = require("express");
const pool = require("./db");
const app = express();
//used to talk to the backend from frontend
const cors = require("cors");
app.use(cors());

app.use(express.json());

app.post("/components", async (req, res) => {
  try {
    const { name, carbon_footprint, parent_id } = req.body;
    const newComponent = await pool.query(
      "INSERT INTO components (name, carbon_footprint, parent_id) VALUES ($1, $2, $3) RETURNING *",
      [name, carbon_footprint, parent_id]
    );
    res.json(newComponent.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error: " + err.message);
  }
});

app.patch("/components/verify/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedComponent = await pool.query(
      "UPDATE components SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    res.json({ message: "Status updated!", data: updatedComponent.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Update Error");
  }
});

app.get("/components/total/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `WITH RECURSIVE supply_chain AS (
          SELECT id, carbon_footprint
          FROM components
          WHERE id = $1
          UNION ALL
          SELECT c.id, c.carbon_footprint
          FROM components c
          INNER JOIN supply_chain sc ON sc.id = c.parent_id
      )
      SELECT SUM(carbon_footprint) as total_footprint FROM supply_chain;`,
      [id]
    );

    res.json({
      productId: id,
      total_carbon_kg: result.rows[0].total_footprint,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Calculation Error");
  }
});

app.listen(5000, () => console.log("Server active on port 5000"));
