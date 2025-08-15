// an example cloud function thar runs everytime a message is pushed to a pub/sub topic.
// This function changes the status of events based on their scheduled time.
// This function is invoked once every minute 
// HIgh Level Flow = Google Cloud Scheduler -> Pub Sub Message -> This Function

const refresh = functions.pubsub.topic('refresh').onPublish(async (message) => {
    try {
        let res = await admin.firestore().collection('spots').get();
        let spots = []
        res.forEach(QDC => {
            let d = QDC.data();
            d.id = QDC.id
            spots.push(d)
        })
        console.log('got the spots')
        let pendingSpots = spots.filter(spot => spot.status === 100)
        let pendingPromiseArr = pendingSpots.map(spot => {
            return admin.firestore().collection('spots').doc(spot.id).update({status: 200})
        })
        let pendingUpdate = await Promise.all(pendingPromiseArr)
        console.log('updated pending..')
        let scheduledSpots = spots.filter(spot => spot.status === 200)
        let scheduledPromiseArr = scheduledSpots.map(spot => {
            console.log(new Date(spot.eventStart) - new Date())
            if ( (new Date(spot.eventStart) - new Date()) <= 0 ) {
                return admin.firestore().collection('spots').doc(spot.id).update({status: 300})
            }
        })
        let scheduledUpdate = await Promise.all(scheduledPromiseArr)
        console.log('updated Scheduled..')
        let activeSpots = spots.filter(spot => spot.status === 300)
        let activePromiseArr = activeSpots.map(spot => {
            if ( ( new Date(spot.eventEnd) - new Date()) <= 0) {
                return admin.firestore().collection('spots').doc(spot.id).update({status: 400})
            }
        })
        let activeUpdate = await Promise.all(activePromiseArr)
        console.log('updated Active..')
    } catch (e) {
        console.log(e)
    }
})