require("dotenv").config();

const MONODBURL = process.env.MONODBURL;
const PORT= process.env.PORT || 3000;


module.exports = {
  MONODBURL,
    PORT
};