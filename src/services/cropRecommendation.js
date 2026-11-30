// These approximate profiles make the recommendation explainable without a server-side model.
const cropProfiles = [
  {
    crop: 'Wheat',
    sowingSeason: 'Rabi (October-December)',
    ideal: { N: 70, P: 40, K: 40, temperature: 20, humidity: 50 },
    tolerance: { N: 60, P: 30, K: 30, temperature: 12, humidity: 30 },
  },
  {
    crop: 'Rice',
    sowingSeason: 'Kharif (June-August)',
    ideal: { N: 90, P: 42, K: 43, temperature: 27, humidity: 82 },
    tolerance: { N: 60, P: 30, K: 30, temperature: 10, humidity: 25 },
  },
  {
    crop: 'Cotton',
    sowingSeason: 'Kharif (April-May)',
    ideal: { N: 60, P: 40, K: 50, temperature: 28, humidity: 60 },
    tolerance: { N: 60, P: 30, K: 30, temperature: 10, humidity: 30 },
  },
  {
    crop: 'Maize',
    sowingSeason: 'Spring (February-March) / Kharif (July-August)',
    ideal: { N: 80, P: 45, K: 40, temperature: 25, humidity: 65 },
    tolerance: { N: 60, P: 30, K: 30, temperature: 12, humidity: 30 },
  },
];

const inputNames = ['N', 'P', 'K', 'temperature', 'humidity'];

function calculateFit(input, profile) {
  const squaredDistance = inputNames.reduce((total, name) => {
    const difference = (input[name] - profile.ideal[name]) / profile.tolerance[name];
    return total + difference * difference;
  }, 0);

  // This is an estimated fit score, not a statistically calibrated model probability.
  return Math.round(100 * Math.exp(-squaredDistance / (2 * inputNames.length)));
}

export function getBestCropRecommendation(input) {
  const best = cropProfiles.reduce((currentBest, profile) => {
    const confidence = calculateFit(input, profile);
    return confidence > currentBest.confidence
      ? { crop: profile.crop, confidence, sowingSeason: profile.sowingSeason }
      : currentBest;
  }, { crop: '', confidence: -1, sowingSeason: '' });

  return best;
}
