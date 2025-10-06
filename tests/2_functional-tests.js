const chai = require('chai');
const chaiHttp = require('chai-http');
const assert = chai.assert;
const server = require('../server.js');

chai.use(chaiHttp);

let Translator = require('../components/translator.js');

suite('Functional Tests', () => {
    test('Valid request', (done) => {
        chai
            .request(server)
            .post('/api/translate')
            .type('form')
            .send({
                text: 'Mangoes are my favorite fruit.',
                locale: 'american-to-british'
            })
            .end((err, res) => {
                assert.equal(res.status, 200);
                console.log(res.body);
                assert.equal(res.body.translation, 'Mangoes are my <span class="highlight">favourite</span> fruit.');
                done();
            });
    });
    test('Invalid locale field' , (done) => {
        chai
            .request(server)
            .post('/api/translate')
            .type('form')
            .send({
                text: 'Kiwis are my favorite fruit.',
                locale: 'newzeland-to-australian'
            })
            .end((err, res) => {
                assert.equal(res.status, 200);
                console.log(res.body);
                assert.equal(res.body.error, 'Invalid value for locale field');
                done();
            });
    });
    test('Missing text field' , (done) => {
        chai
            .request(server)
            .post('/api/translate')
            .type('form')
            .send({
                locale: 'american-to-british'
            })
            .end((err, res) => {
                assert.equal(res.status, 200);
                console.log(res.body);
                assert.equal(res.body.error, 'Required field(s) missing');
                done();
            });
    });
    test('Missing locale field' , (done) => {
        chai
            .request(server)
            .post('/api/translate')
            .type('form')
            .send({
                text: 'Kiwis are my favorite fruit.'
            })
            .end((err, res) => {
                assert.equal(res.status, 200);
                console.log(res.body);
                assert.equal(res.body.error, 'Required field(s) missing');
                done();
            });
    });
    test('Empty text field' , (done) => {
        chai
            .request(server)
            .post('/api/translate')
            .type('form')
            .send({
                text: '',
                locale: 'american-to-british'
            })
            .end((err, res) => {
                assert.equal(res.status, 200);
                console.log(res.body);
                assert.equal(res.body.error, 'No text to translate');
                done();
            });
    });
    test('No translation' , (done) => {
        chai
            .request(server)
            .post('/api/translate')
            .type('form')
            .send({
                text: 'Apple pies are the best.',
                locale: 'american-to-british'
            })
            .end((err, res) => {
                assert.equal(res.status, 200);
                console.log(res.body);
                assert.equal(res.body.translation, 'Everything looks good to me!');
                done();
            });
    });
});
