export const earthDiameterKm=12742;
export const moonDiameterKm=3474.8;
// NASA/JPL CNEOS mean semimajor axis. Displayed ruler runs center to center.
export const distanceKm=384400;
export const distanceInDiameters=distanceKm/earthDiameterKm;
export const diskCount=Math.floor(distanceInDiameters);
export const stepFraction=distanceInDiameters-diskCount;
export const moonRadiusInEarthDiameters=moonDiameterKm/(2*earthDiameterKm);
