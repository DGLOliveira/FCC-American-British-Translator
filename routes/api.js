'use strict';

const Translator = require('../components/translator.js');

module.exports = function (app) {

  const translator = new Translator();

  app.route('/api/translate')
    .post((req, res) => {
      console.log(req.body.text, req.body.locale);
      if (req.body.text === undefined || req.body.locale === undefined) {
        console.log("Required field(s) missing");
        return res.send({ error: "Required field(s) missing" });
      }else if(req.body.text === "") {
        console.log("No text to translate");
        return res.send({ error: "No text to translate" });
      }else {
        if (req.body.locale !== "american-to-british" && req.body.locale !== "british-to-american") {
          console.log("Invalid value for locale field");
          return res.send({ error: "Invalid value for locale field" });
        } else {
          let response = [];
          if (req.body.locale === "american-to-british") {
            response = translator.americanToBritish(req.body.text);
          } else if (req.body.locale === "british-to-american") {
            response = translator.britishToAmerican(req.body.text);
          }
          if (!response) {
            console.log("Something went wrong");
            return res.send({ error: "Something went wrong" })
          } else if (response[1].length === 0) {
            console.log("Everything looks good to me!");
            return res.send({ text: req.body.text, translation: "Everything looks good to me!" });
          } else {
            let parsedResponse = response[0];
            response[1].forEach((item) => {
              parsedResponse = parsedResponse.replace(item, `<span class="highlight">${item}</span>`);
            })
            console.log(parsedResponse);
            return res.send({ text: req.body.text, translation: parsedResponse });
          }
        }
      }
    });
};
