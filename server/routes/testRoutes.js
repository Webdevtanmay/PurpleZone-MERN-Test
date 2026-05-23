const express = require("express");

const router = express.Router();

router.get("/statements",(req,res)=>{

  const allStatements = [

    "He are my friend.",

    "I is happy.",

    "She have a pen.",

    "They was playing football.",

    "We is going home.",

    "She go to school daily.",

    "He don't like mango.",

    "I has completed homework.",

    "The cat sleep on sofa.",

    "You was late yesterday."

  ];

  // random shuffle
  const shuffled = allStatements.sort(
    ()=>0.5 - Math.random()
  );

  // first 3
  const selectedStatements =
    shuffled.slice(0,3);

  res.json(selectedStatements);

});

module.exports = router;