const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require("./american-to-british-titles.js")
const britishOnly = require('./british-only.js')

class Translator {

    britishToAmerican(text) {
        console.log(text);
        let matches = {};
        Object.keys(americanToBritishSpelling).forEach((key) => {
            if (text.match(new RegExp(`\\b${americanToBritishSpelling[key]}\\b`, 'gi'))) {
                matches[americanToBritishSpelling[key]] = key;
            }
        });
        Object.keys(britishOnly).forEach((key) => {
            if (text.match(new RegExp(`\\b${key}\\b`, 'gi'))) {
                matches[key] = britishOnly[key];
            }
        });
        Object.keys(americanToBritishTitles).forEach((key) => {
            if (text.match(new RegExp(`\\b${americanToBritishTitles[key]}\\b`, 'gi'))) {
                matches[americanToBritishTitles[key]] = key.charAt(0).toUpperCase() + key.slice(1);
            }
        });
        let times = text.match(/\d\.\d\d/gi);
        if (times) {
            times.forEach((time) => {
                let newTime = time.slice(0, 1) + ':' + time.slice(2);
                console.log(text.search(time));
                if(text[text.search(time)-1] && text[text.search(time)-1].match(/\d/)){
                    newTime= text[text.search(time)-1] + newTime;
                    matches[text[text.search(time)-1] + time] = newTime;
                    
                }else{
                    matches[time] = newTime;
                }
            })
        }
        console.log(matches);
        Object.keys(matches).forEach((key) => {
            let regex = new RegExp(key, 'gi');
            text = text.replaceAll(regex, matches[key]);
        });
        console.log(text);
        let highlight = [];
        Object.keys(matches).forEach((key) => {
            highlight.push(matches[key]);
        })
        console.log(highlight);
        return [text, highlight];
    }

    americanToBritish(text) {
        console.log(text);
        let matches = {};
        Object.keys(americanToBritishSpelling).forEach((key) => {
            if (text.match(new RegExp(`\\b${key}\\b`, 'gi'))) {
                matches[key] = americanToBritishSpelling[key];
            }
        });
        Object.keys(americanOnly).forEach((key) => {
            if (text.match(new RegExp(`\\b${key}\\b`, 'gi'))) {
                matches[key] = americanOnly[key];
            }
        });
        Object.keys(americanToBritishTitles).forEach((key) => {
            if (text.match(new RegExp(`\\b${key}\.\\b`, 'gi'))) {
                matches[key] = americanToBritishTitles[key].charAt(0).toUpperCase() + americanToBritishTitles[key].slice(1);
            }
        });
        let times = text.match(/\d\:\d\d/gi);
        if (times) {
            times.forEach((time) => {
                let newTime = time.slice(0, 1) + '.' + time.slice(2);
                console.log(text.search(time));
                if(text[text.search(time)-1] && text[text.search(time)-1].match(/\d/)){
                    newTime= text[text.search(time)-1] + newTime;
                    matches[text[text.search(time)-1] + time] = newTime;
                    
                }else{
                    matches[time] = newTime;
                }
            })
        }
        console.log(matches);
        Object.keys(matches).forEach((key) => {
            let regex = new RegExp(key, 'gi');
            text = text.replaceAll(regex, matches[key]);
        });
        console.log(text);
        let highlight = [];
        Object.keys(matches).forEach((key) => {
            highlight.push(matches[key]);
        })
        console.log(highlight);
        return [text, highlight];
    }

}

module.exports = Translator;