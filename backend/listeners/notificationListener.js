const parcelEvents = require('../events/parcelEvents');

/**
 * Registers asynchronous notification listeners on the shared parcelEvents emitter.
 */
const registerNotificationListeners = () => {
  parcelEvents.on('parcel-booked', (payload) => {
    const startTime = new Date().toISOString();
    console.log(
      `[NOTIFY] start | ${startTime} | trackingId=${payload.trackingId} | to=${payload.customerEmail} | dest=${payload.destinationCity}`
    );

    setTimeout(() => {
      try {
        if (!payload || !payload.trackingId) {
          throw new Error('Invalid notification payload');
        }
        const doneTime = new Date().toISOString();
        console.log(
          `[NOTIFY] done  | ${doneTime} | SMS sent for ${payload.trackingId} -> ${payload.destinationCity} (${payload.customerEmail})`
        );
      } catch (err) {
        console.error(`[NOTIFY] error | ${new Date().toISOString()} | ${err.message}`);
      }
    }, 2000);
  });
};

module.exports = registerNotificationListeners;
