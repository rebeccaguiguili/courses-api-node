const express = require("express");
const router = express.Router();

let courses = require("../data/courses.data");

const { authMock, requireRole } = require("../middlewares/auth.middleware");

router.get("/", (req, res) => {
  let result = [...courses];

  const { q, category, level, published, limit } = req.query;

  if (q) {
    result = result.filter(c =>
      c.title.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (category) {
    result = result.filter(c => c.category === category);
  }

  if (level) {
    result = result.filter(c => c.level === level);
  }

  if (published) {
    result = result.filter(c => c.published === (published === "1"));
  }

  if (limit) {
    result = result.slice(0, Number(limit));
  }

  res.json({
    requestTime: req.requestTime,
    data: result
  });
});

router.post("/", authMock, requireRole("INSTRUCTOR","ADMIN"), (req,res)=>{
  const { title, category, level } = req.body;

  const newCourse = {
    id: courses.length + 1,
    title,
    category,
    level,
    published: false
  };

  courses.push(newCourse);

  res.status(201).json(newCourse);
});

router.delete("/:id", authMock, requireRole("ADMIN"), (req,res)=>{
  const id = Number(req.params.id);

  courses = courses.filter(c => c.id !== id);

  res.json({ message: "Course deleted" });
});

router.get("/stats", (req,res)=>{
  const total = courses.length;
  const publishedCount = courses.filter(c=>c.published).length;

  res.json({
    total,
    published: publishedCount,
    unpublished: total - publishedCount
  });
});

module.exports = router;