const express = require('express');
const cors = require('cors');
const stripe = require('./stripe');
const functions = require('firebase-functions');
const uuidv4 = require('uuid/v4');
const admin = require('firebase-admin');
const {Storage} = require('@google-cloud/storage')
let storage = new Storage(({keyFilename: 'creds.json'}))
const fs = require('fs');
var crypto = require('crypto')
const app = express();

app.use(cors());

app.use((req, res, next) => {
    const tokenId = req.get('Authorization').split('Bearer ')[1];
    admin.auth().verifyIdToken(tokenId)
    .then((decoded) => {
        res.locals.user = decoded;
        return next()
    }) .catch(next);
});

app.use((err, req, res, next) => {
    if (err) {
        console.error(err.stack)
        res.status(500).send('Not Authorized')
    }
});

app.post('/addCustomer', async (req, res) => {
    try {
        let {ssToken, bankToken, cardToken, individual, vDocs} = req.body;
        if (ssToken === null, bankToken === null, cardToken === null, individual === null, vDocs === null) return res.status(500).send('Request info missing');
        let customer = await stripe.createCustomer(res.locals.user.email, cardToken.id);
        let subscription = await stripe.subscibeToPlan(customer.id, 'plan_F5VHkyT0qlHhly')
        let writeSub = await admin.firestore().collection('users').doc(res.locals.user.uid).update({ stripe: {customer, subscription}, vDocs })
        // process id verification images
        delete individual.verification
        individual.id_number = ssToken.id
        let tos = {
            date: new Date(),
            ip: ssToken.client_ip
        }
        let accountRes = await stripe.createAccount(res.locals.user.email, bankToken.id, tos, individual, true)
        let writeAccount = await admin.firestore().collection('users').doc(res.locals.user.uid).update({account: accountRes})
        let updatedProfile = await admin.firestore().collection('users').doc(res.locals.user.uid).get()
        return res.status(200).send(updatedProfile)
    } catch (e) {
        return res.status(500).send(e)
    }
})


app.post('/uploadImage', async (req, res) => {
    try {
        let data = {image, isSensitive} = req.body;
    if (!data.image) return res.status(500).send('Request info missing');
    if(!data.isSensitive) data.isSensitive = false;
    let i = data.image;
    let mimeType = i.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/)[1];
    let base64EncodedImageString = i.replace(/^data:image\/\w+;base64,/, '');
    let imageBuffer = new Buffer(base64EncodedImageString, 'base64');
    let bucket = storage.bucket('realfire-user');
    let refName = data.isSensitive ? `${res.locals.user.uid}/private/${uuidv4()}.jpg` : `${res.locals.user.uid}/public/${uuidv4()}.jpg`;
    let file = await bucket.file(refName)
    let savedFile = await file.save(imageBuffer)
    await file.setMetadata({contentType: mimeType})
    let today = new Date()
    let key = uuidv4() + uuidv4()
    let hash = crypto.createHash('md5').update(key).digest('base64');
    let options = {
        action: 'read', 
        expires: today.setUTCFullYear(today.getUTCFullYear() + 100),
        contentMd5: data.isSensitive ? hash : null
    }
    let signedUrl = await file.getSignedUrl(options)
    console.log(signedUrl)
    res.status(200).send({
        imageUrl: signedUrl,
        key
    });
    } catch (e) {
        console.log(e)
    }
})

module.exports =  functions.https.onRequest(app);