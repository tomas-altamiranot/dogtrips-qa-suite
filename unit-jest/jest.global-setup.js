// Pins the run's time zone to the business one (Mérida / Mexico City).
// Without it, date-based tests would give different results on a UTC
// machine (for example a CI server) and on ours.
module.exports = async () => {
    process.env.TZ = 'America/Mexico_City'
}
