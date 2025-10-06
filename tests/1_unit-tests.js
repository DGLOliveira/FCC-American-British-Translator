const chai = require('chai');
const assert = chai.assert;

const Translator = require('../components/translator.js');

suite('Unit Tests', () => {
    const translator = new Translator;
    suite('Translate to British English', () => {
        test('"favorite" to "favourite"', () => {
            assert.equal(translator.americanToBritish("Mangoes are my favorite fruit.")[0], 'Mangoes are my favourite fruit.');
        });
        test('"yogurt" to "youghurt"', () => {
            assert.equal(translator.americanToBritish("I ate yogurt for breakfast.")[0], 'I ate yoghurt for breakfast.');
        });
        test('"condo" to "flat"', () => {
            assert.equal(translator.americanToBritish("We had a party at my friend's condo.")[0], "We had a party at my friend's flat.",);
        });
        test('"trashcan" to "bin"', () => {
            assert.equal(translator.americanToBritish("Can you toss this in the trashcan for me?")[0], "Can you toss this in the bin for me?");
        });
        test('"parking lot" to "car park"', () => {
            assert.equal(translator.americanToBritish("The parking lot was full.")[0], 'The car park was full.');
        });
        test('"Rube Goldberg machine" to "Heath Robinson device"', () => {
            assert.equal(translator.americanToBritish("Like a high tech Rube Goldberg machine.")[0], 'Like a high tech Heath Robinson device.');
        });
        test('"play hooky" to "bunk off"', () => {
            assert.equal(translator.americanToBritish("To play hooky means to skip class or work.")[0], 'To bunk off means to skip class or work.');
        });
        test('"Mr." to "Mr"', () => {
            assert.equal(translator.americanToBritish("No Mr. Bond, I expect you to die.")[0], 'No Mr Bond, I expect you to die.');
        });
        test('"Dr." to "Dr"', () => {
            assert.equal(translator.americanToBritish("Dr. Grosh will see you now.")[0], 'Dr Grosh will see you now.');
        });
        test('"hh:mm" to "hh.mm"', () => {
            assert.equal(translator.americanToBritish("Lunch is at 12:15 today.")[0], 'Lunch is at 12.15 today.');
        });
    });
    suite('Translate to American English', () => {
        test('"footie" to "soccer"', () => {
            assert.equal(translator.britishToAmerican("We watched the footie match for a while.")[0], 'We watched the soccer match for a while.');
        });
        test('"Paracetamol" to "Tylenol"', () => {
            assert.equal(translator.britishToAmerican("Paracetamol takes up to an hour to work.")[0], 'Tylenol takes up to an hour to work.');
        });
        test('"caramelise" to "caramelize"', () => {
            assert.equal(translator.britishToAmerican("First, caramelise the onions.")[0], 'First, caramelize the onions.');
        });
        test('"bank holiday" to "public holiday" + ""funfair" to "carnival"', () => {
            assert.equal(translator.britishToAmerican("I spent the bank holiday at the funfair.")[0], 'I spent the public holiday at the carnival.');
        });
        test('"bicky" to "chippy" + "chippy" to "fish-and-chip shop"', () => {
            assert.equal(translator.britishToAmerican("I had a bicky then went to the chippy.")[0], 'I had a cookie then went to the fish-and-chip shop.');
        });
        test('"bits and bobs" to "odds and ends" + "bum bag" to "fanny pack"', () => {
            assert.equal(translator.britishToAmerican("I've just got bits and bobs in my bum bag.")[0], "I've just got odds and ends in my fanny pack.");
        });
        test('"car boot sale" to "swap meet"', () => {
            assert.equal(translator.britishToAmerican("The car boot sale at Boxted Airfield was called off.")[0], 'The swap meet at Boxted Airfield was called off.');
        });
        test('"Mrs" to "Mrs."', () => {
            assert.equal(translator.britishToAmerican("Have you met Mrs Kalyani? ")[0], 'Have you met Mrs. Kalyani? ');
        });
        test('"Prof" to "Prof."', () => {
            assert.equal(translator.britishToAmerican("Prof Joyner of King's College, London.")[0], "Prof. Joyner of King's College, London.");
        });
        test('"4.30" to "4:30"', () => {
            assert.equal(translator.britishToAmerican("Tea time is usually around 4 or 4.30.")[0], 'Tea time is usually around 4 or 4:30.');
        });
    });
    suite('Highlight translation', () => {
        test('"favourite"', () => {
            assert.equal(translator.americanToBritish("Mangoes are my favorite fruit.")[1][0], 'favourite');
        });
        test('"yoghurt"', () => {
            assert.equal(translator.americanToBritish("I ate yogurt for breakfast.")[1][0], 'yoghurt');
        });
        test('"soccer"', () => {
            assert.equal(translator.britishToAmerican("We watched the footie match for a while.")[1][0], 'soccer');
        });
        test('"Tylenol"', () => {
            assert.equal(translator.britishToAmerican("Paracetamol takes up to an hour to work.")[1][0], 'Tylenol');
        });
    });
});
