/* Floor 8, The Ghosts of Earth: the data. src/flat-map.js is the app that draws it.
   The floor is a copy of the real Earth, so this map uses real geography. Units are kilometres, x runs east, y runs north, and
   0,0 is El Capitolio in Havana. ll() turns a longitude and latitude into those units. The coastlines are Natural Earth 1:10m
   (public domain), with the Havana seafront and Key Vaca redrawn by hand. Places the book names sit where the real ones are.
   conf: b = the book says where, w = worked out from the book's directions, g = a guess in the right area. */
const UU = 10, KX = 101.9, KY = 110.7, ll = (lon, lat) => [(lon + 82.3596) * KX, (lat - 23.1353) * KY];
const { P2, poly, disc, rect } = pen(UU, 2);
const pairs = a => a.reduce((r, v, i) => (i % 2 ? r[r.length - 1].push(v) : r.push([v]), r), []);

// Coastlines and the edge of the first area (99 km from the start, and 6 km out to sea), as x,y,x,y in kilometres
const GEO = {
  cuba: [[-104.21,-101.64,-105.67,-101.45,-106.04,-103.13,-107.51,-105,-112.64,-105.56,-117.78,-104.81,-122.55,-102.95,-121.45,-102.01,-123.28,-98.46,-124.02,-98.46,-127.68,-104.07,-130.99,-105.94,-133.55,-106.68,-132.82,-105.19,-136.59,-105.75,-136.59,-36.96,-133.55,-37.71,-131.72,-37.52,-129.52,-36.21,-129.52,-35.28,-130.99,-36.21,-130.99,-35.47,-131.72,-35.28,-129.52,-33.97,-127.32,-33.22,-122.18,-33.04,-120.35,-28.92,-119.61,-28.55,-115.58,-28.55,-116.31,-30.04,-114.11,-30.42,-111.54,-26.31,-109.71,-25.75,-105.67,-27.8,-106.41,-28.92,-105.31,-28.55,-102.74,-26.68,-102.37,-24.81,-98.7,-20.32,-88.43,-14.72,-86.23,-14.72,-83.3,-16.4,-84.76,-19.2,-83.66,-22.19,-82.56,-22.75,-79.99,-20.14,-81.83,-18.64,-81.46,-17.15,-79.99,-15.84,-72.66,-13.78,-71.56,-12.85,-69.72,-12.85,-67.52,-14.16,-65.32,-12.85,-63.85,-14.53,-65.69,-15.09,-66.05,-15.65,-65.69,-16.77,-64.95,-17.15,-63.12,-15.65,-63.49,-17.89,-61.65,-17.89,-59.45,-16.59,-56.88,-11.35,-49.91,-11.91,-45.14,-10.6,-35.97,-11.17,-30.61,-10.43,-30.61,-10.99,-29.48,-10.84,-27.89,-10.63,-26.53,-10.44,-25.71,-10.33,-25.11,-10.25,-24.5,-10.11,-23.72,-9.79,-22.93,-9.4,-22.36,-9.17,-22.14,-9.25,-22.12,-9.5,-22.1,-9.61,-22.05,-9.43,-21.98,-9.12,-21.75,-8.89,-21.23,-8.84,-20.55,-8.86,-19.91,-8.83,-19.35,-8.67,-18.81,-8.45,-18.38,-8.28,-18.11,-8.24,-17.94,-8.23,-17.77,-8.11,-17.59,-7.77,-17.42,-7.32,-17.16,-6.9,-16.76,-6.56,-16.28,-6.27,-15.84,-6.01,-15.44,-5.76,-15.31,-5.68,-15.08,-5.55,-14.82,-5.46,-14.71,-5.61,-14.7,-5.89,-14.66,-6.01,-14.58,-5.82,-14.48,-5.46,-14.31,-5.13,-13.99,-4.83,-13.6,-4.56,-13.29,-4.41,-13.15,-4.48,-13.09,-4.68,-13.03,-4.79,-12.96,-4.69,-12.89,-4.51,-12.78,-4.41,-12.6,-4.49,-12.39,-4.65,-12.17,-4.74,-11.96,-4.66,-11.75,-4.52,-11.45,-4.41,-11,-4.41,-10.47,-4.44,-10.03,-4.41,-9.76,-4.24,-9.58,-3.99,-9.42,-3.74,-9.26,-3.5,-9.12,-3.26,-8.96,-3.02,-8.75,-2.82,-8.53,-2.62,-8.29,-2.41,-8.06,-2.18,-7.82,-1.93,-7.58,-1.69,-7.34,-1.48,-7.11,-1.29,-6.87,-1.08,-6.63,-0.86,-6.39,-0.63,-6.15,-0.42,-5.91,-0.24,-5.68,-0.1,-5.49,-0.01,-5.39,-0.02,-5.34,-0.08,-5.29,-0.17,-5.23,-0.27,-5.18,-0.39,-5.14,-0.48,-5.07,-0.51,-5.01,-0.5,-4.98,-0.45,-5.01,-0.37,-5.08,-0.25,-5.09,-0.11,-5.05,0.03,-4.95,0.18,-4.83,0.35,-4.67,0.55,-4.48,0.77,-4.27,0.96,-4.05,1.14,-3.8,1.29,-3.56,1.38,-3.3,1.39,-3.03,1.35,-2.79,1.3,-2.59,1.25,-2.42,1.2,-2.28,1.16,-2.18,1.15,-2.1,1.15,-2.03,1.13,-1.94,1.07,-1.86,1,-1.75,0.93,-1.62,0.88,-1.47,0.84,-1.31,0.82,-1.17,0.84,-1.02,0.88,-0.86,0.93,-0.67,0.99,-0.48,1.06,-0.3,1.13,-0.13,1.2,0.01,1.27,0.13,1.3,0.21,1.26,0.27,1.18,0.34,1.1,0.42,1.01,0.52,0.93,0.62,0.83,0.74,0.73,0.87,0.62,0.98,0.5,1.05,0.37,1.11,0.23,1.13,0.08,1.12,-0.08,1.09,-0.26,1.03,-0.42,0.92,-0.57,0.78,-0.72,0.72,-0.86,0.8,-1.01,0.95,-1.16,1.13,-1.31,1.33,-1.45,1.56,-1.58,1.79,-1.69,2.05,-1.79,2.32,-1.86,2.56,-1.86,2.77,-1.76,2.94,-1.6,3.02,-1.42,2.93,-1.23,2.75,-1.04,2.56,-0.86,2.36,-0.73,2.16,-0.61,2.05,-0.48,2.11,-0.3,2.27,-0.11,2.35,0.08,2.3,0.25,2.16,0.42,2,0.58,1.8,0.7,1.56,0.8,1.33,0.91,1.12,1.02,0.91,1.14,0.72,1.26,0.53,1.4,0.36,1.55,0.32,1.7,0.44,1.85,0.69,2.01,0.98,2.16,1.29,2.3,1.64,2.44,2,2.62,2.31,2.89,2.62,3.19,3.02,3.45,3.59,3.64,4.25,3.79,4.85,3.9,5.32,3.97,5.73,4,6.07,4.01,6.36,4.01,6.58,3.98,6.74,3.9,6.81,3.69,6.82,3.42,6.84,3.29,6.87,3.38,6.91,3.61,7.04,3.84,7.32,4.07,7.69,4.31,8.11,4.51,8.55,4.62,9.04,4.7,9.64,4.78,10.51,4.92,11.49,5.07,12.19,5.17,12.19,5.64,14.28,6.59,21.25,4.91,33.36,7.15,38.13,3.98,50.6,1.73,52.8,2.48,71.51,2.29,74.45,3.23,75.55,2.67,79.22,2.48,83.98,-0.7,84.35,-2.94,83.62,-7.43,82.15,-8.92,84.72,-9.67,87.29,-8.92,88.75,-4.62,89.49,-3.88,99.76,-2.01,100.86,-1.63,101.96,-0.32,109.3,0.98,114.8,3.41,117,5.28,123.24,8.46,125.07,7.71,123.97,6.59,121.04,5.28,116.27,4.16,110.76,0.8,109.3,-0.51,109.3,-1.26,114.07,-2.38,119.57,-9.3,123.24,-11.17,125.44,-11.17,126.17,-10.6,129.11,-6.68,130.57,-3.5,133.88,-2.75,138.54,-3.48,138.54,-119.37,133.51,-116.97,129.47,-116.22,128.01,-115.1,123.97,-106.68,124.7,-100.14,120.3,-94.72,117.73,-94.91,117,-96.03,118.47,-102.2,118.47,-115.66,117.73,-119.02,115.53,-118.83,117,-116.4,116.63,-113.04,115.17,-109.67,114.07,-108.93,110.76,-110.42,110.03,-114.35,108.93,-114.91,106.36,-113.6,105.26,-115.47,104.16,-115.84,100.49,-114.16,98.29,-106.87,94.26,-105.19,89.49,-105.19,85.08,-102.95,82.88,-104.81,80.32,-105.94,79.95,-104.81,79.22,-104.44,72.25,-102.01,70.78,-103.69,66.01,-103.69,63.81,-102.95,63.81,-104.25,61.24,-104.44,61.97,-105.94,56.1,-105.38,54.64,-104.81,52.07,-101.82,50.97,-100.33,50.6,-98.65,48.77,-96.78,34.46,-90.98,30.43,-88.37,27.49,-87.8,26.02,-84.63,22.72,-84.44,20.89,-83.69,19.79,-81.82,20.52,-79.95,24.56,-77.9,36.29,-78.27,39.96,-77.34,42.9,-77.71,47.67,-77.15,52.8,-78.08,57.94,-77.15,61.97,-75.47,63.07,-75.65,68.94,-74.35,71.14,-72.1,72.25,-71.73,71.88,-69.3,72.61,-68.36,72.25,-66.5,72.98,-62.2,70.04,-61.64,61.61,-55.09,49.13,-50.42,37.4,-51.35,26.76,-53.22,16.49,-49.67,2.18,-50.61,-3.32,-49.48,-9.93,-50.42,-15.43,-49.11,-19.47,-50.61,-24.23,-49.48,-27.9,-50.42,-38.54,-47.43,-40.74,-47.62,-42.94,-48.55,-44.04,-50.42,-44.78,-56.78,-49.91,-59.02,-57.25,-65,-61.29,-65.75,-71.19,-71.54,-74.13,-74.53,-79.99,-85.75,-82.2,-88.18,-85.5,-88.55,-88.8,-87.43,-91.73,-87.8,-91.73,-89.67,-94.3,-90.05,-94.67,-92.29,-98.34,-94.72,-100.17,-96.96,-100.17,-98.46,-101.27,-100.7,-102.37,-101.45,-102.74,-101.08,-102.74,-102.01,-103.47,-102.76],
    [-23.5,-133.8,-27.5,-134.5,-30.5,-133.2,-31.6,-131.4,-29,-130.8],
    [-120.7,-130,-125.5,-130,-127.3,-129.3,-126.2,-128.7],
    [82.5,-119.2,82.9,-120.7,79.2,-120.1,78.5,-117.7,79.2,-117.2,80.3,-117.5],
    [-15.1,-60.3,-16.5,-63.7,-17.3,-63.3,-16.9,-56.4,-17.3,-54.9,-16.2,-55.3],
    [-65,-135.5,-60.9,-134,-65.7,-132.7,-64.2,-131.4,-51,-133,-36.8,-136.7,-66.8,-136.7]],
  fl: [[227.4,328.1,227.4,327.2,228.9,324.7,227.4,292.2,226.7,292.2,226.7,296.9,227.4,301.9,227.4,304.7,227.1,306.2,226,306.2,222.3,301.4,221.9,297.4,220.5,294.5,220.5,289.8,219,287.7,216,287.2,214.9,286.2,214.2,282.5,212,277.8,209.1,274.8,208.7,272.8,208.7,267.4,205.4,261,205.8,256.7,207.2,255,205.8,251.3,208.7,248.8,208.3,247.5,204.7,244.4,199.5,238.4,199.2,236.3,197.3,234.5,197,230.9,199.5,228.1,199.5,227,195.9,231.1,194.4,231.7,194.4,233.3,192.9,233.1,190.7,232.2,189.6,230.9,191.8,230.5,193.7,229.6,194.8,227.9,195.1,225.7,194.4,225.7,194,228.1,192.6,229.4,190.7,229.8,188.9,228.7,188.2,230,186.7,230.9,187.4,232,188.9,232.4,188.2,233.9,182.7,233.7,181.2,233.1,180.1,231.3,179.7,229,178.6,227.4,177.2,227.9,177.9,228.7,173.5,227.5,174.2,225.7,174.2,224.9,173.5,224,172.8,224,171.3,224.9,168,222.5,165.1,222.3,163.6,222.9,162.5,224,161.8,222.5,159.6,224,159.2,223.2,158.5,222.9,157.4,223.2,157.7,224.9,154.8,225.7,153.3,227,150,225.1,147.8,222.5,146,222.1,141.9,222.1,129.8,219.9,128,220.2,123.2,224.7,120.7,231.7,120.7,235,121.8,239.5,123.6,243.1,125.4,244.5,124.7,243.1,127.3,241.9,130.6,236.7,140.1,232.4,140.1,231.7,137.9,230.9,137.9,230.2,139.7,229.4,141.9,229.4,144.1,230,146,231.3,147.1,233.7,146.3,235.6,140.5,241.7,138.6,242.7,135,243.2,132.8,244.5,128.7,245.3,124,249,123.2,250.2,122.9,253.7,121,258.9,117.7,262.7,116.6,264.7,119.2,266.8,119.6,268.5,118.5,268.8,116.3,268.3,114.8,268.8,113.3,274.8,111.5,278.8,111.5,280.3,110.4,281.2,110,282.3,110,284.4,105.6,284.7,103.4,289.2,102,289.8,105.6,293.1,103.1,296.9,98.3,300.6,93.9,301.7,91.3,303.2,90.2,305.1,89.1,306,87.7,304.6,85.5,306.2,83.3,307,81,308.3,78.5,306.8,79.2,307.9,78.5,308.9,77.7,308.7,76.6,309,75.5,310,75.2,311.3,74.1,310.5,73.3,309,72.2,308.3,69.7,308.3,68.2,309.8,66.7,307.5,66.7,306.8,64.9,307.2,63.8,308.3,62.7,312.4,64.2,313,67.8,310.5,69.7,312.2,70.8,315,67.1,314.8,66,315,64.9,316,63.8,317.3,63.8,318.6,64.5,319.5,61.6,321.7,60.1,324.6,59.3,328.2],
    [86.9,165.7,84.4,163.8,81,162.3,73.7,160.2,73.7,161,75.5,162.7,77,163.2,77.7,162.7,79.9,163.6,82.2,165.7,79.2,167.9,83.6,166.2,84.4,164.9,84.7,164.9,85.5,166.4,85.1,167.5,84,168.1,82.2,167.9,82.5,169.8,80.7,170.2,81.4,172.4,82.2,172.4,82.2,171.8,82.9,171.6,86.9,166.4],
    [96.1,178.6,99,176.3,102.3,171.6,103.8,167.3,101.6,165.7,101.6,168.8,94.6,179.3],
    [146,180.4,144.1,180.1,142.7,178.8,135.3,175.6,143,180.8,146.3,181.6],
    [204.3,229.2,203.2,226.4,203.6,224,195.5,215.9,194.4,215.4,192.9,215.8,190.7,210.7,187.4,208.1,183.8,203.2,181.6,201,179.4,200.8,179,202.1,182.7,203.6,183.8,207.4,184.5,208.1,186,208.3,186.7,208.8,188.2,211.1,190.7,213.7,191.5,215,191.1,216.5,194.4,217.4,195.1,218.8,194.8,219.9,195.9,219.5,196.2,220.8,195.9,221.9,194.4,222.3,192.9,221.7,193.7,223.8,198.4,222.7,200.3,227.5,203.9,231.7,205,233.9,204.7,235.6,203.2,236.9,202.8,238,203.6,238.8,206.9,239.5,210.9,244.4,212.7,245.5,214.9,244.5,212.7,242.3,211.3,239.7,210.9,237.6,207.6,233.9],
    [106,172.6,106.4,170.9,106,170.5,103.8,173.1,104.2,173.7],
    [67.5,161.2,68.9,161.2,71.5,161.9,72.2,159.5,64.5,157.3,66,158.8,66,159.5,65.3,160.6,66,161.9,66.7,161.9],
    [220.8,257.3,218.2,252.4,216.8,251.1,216,251.3,217.5,252.4,218.6,254.3,220.1,260.6,221.2,261.6,221.6,261],
    [222.7,281,221.9,281.9,221.9,283.1,223,284,221.9,284.7,221.9,285.5,222.7,285.9,223.8,287.7,224.5,287.7,224.5,281.6,223.8,280.8],
    [96.1,168.7,96.8,168.3,96.5,167.3,95.4,168.3],
    [111.9,170.2,112.2,169.6,110.4,168.3,111.5,170],
    [93.9,168.8,93.5,167.7,93.2,167.7,91.3,170,92.4,170.7,92.1,170.7,92.1,171.1,92.8,171.1],
    [89.9,168.1,89.5,167.7,89.1,168.5,88,169.2,86.6,168.8,85.8,169.4,85.5,170.3,86.2,173,88.4,172.4,89.5,171.3],
    [169.1,192.8,165.8,189.8,165.1,190,165.4,190.7,169.1,193.3],
    [134.2,240.4,134.6,239.3,133.1,237.3,132.4,236.7,131.7,237.1,130.6,239.9,130.9,240.8,132.4,241],
    [129.8,243.1,129.5,241,126.2,243.6,126.5,244.4,127.3,244.2,126.9,243.8,129.5,244],
    [100.9,296.1,98.3,295.2,97.9,294.1,95.4,296.3,93.9,295.4,93.5,299.7,94.6,300.6],
    [91.7,297.4,89.9,300.3,88,300.4,87.3,301.2,86.2,298.9,86.2,299.7,85.5,300.4,85.8,301.6,90.2,303.1,91.3,302.3,92.1,300.6,92.1,299.7,92.8,298.6,92.4,297.8],
    [70.8,305.7,71.1,304.6,69.7,301.7,67.5,302.3,67.5,303.1,66,304.9,66.4,305.9,67.5,306,69.7,306.2],
    [84.4,303.6,82.9,301,82.5,301.4,82.9,304,82.2,304.4,81.4,305.5,81.8,306.4,82.9,306.2,83.6,305.5,83.3,304.9],
    [63.1,159.1,63.8,158.2,63.8,157.3,62,158.8,61.2,157.3,60.1,156.7,58.7,156.1,55.4,155.8,56.1,157.4,56.8,157.8,59,157.3,62,159.5],
    [158.8,187.2,159.6,187.7,160.3,187.7,160.3,187.2,158.8,185.3,153.3,184.7,158.8,189],
    [177.5,199.9,176.8,198,173.5,195.4,176.8,199.3],
    [125.81,173.82,125.73,173.94,125.78,174.05,125.91,174.15,126.08,174.28,126.32,174.4,126.62,174.49,127,174.48,127.43,174.43,127.84,174.45,128.18,174.59,128.49,174.8,128.86,175.04,129.32,175.31,129.83,175.62,130.39,175.92,131.05,176.24,131.77,176.55,132.43,176.81,132.98,177.01,133.48,177.17,133.96,177.25,134.45,177.26,134.92,177.21,135.28,177.09,135.55,176.88,135.71,176.61,135.69,176.37,135.43,176.21,135,176.08,134.47,175.92,133.83,175.72,133.09,175.5,132.43,175.26,131.87,175.02,131.39,174.78,131,174.49,130.76,174.12,130.63,173.72,130.49,173.32,130.36,172.93,130.24,172.55,129.98,172.27,129.51,172.13,128.91,172.09,128.35,172.11,127.88,172.17,127.45,172.31,127.13,172.49,127.02,172.77,127.02,173.1,126.93,173.38,126.58,173.56,126.12,173.7]],
  limit: [29,-94.7,25,-93.3,22,-90.4,17.6,-88.7,16,-87.2,14.3,-84.3,13.8,-82,14.2,-79.6,15.8,-76.2,18.2,-74.1,24.2,-71.9,35.6,-72.2,39.6,-71.3,43.1,-71.7,47.6,-71.2,52.8,-72,56.2,-71.4,60.7,-69.6,65.9,-68.9,66.3,-66.3,58.7,-60.4,48.2,-56.5,38.2,-57.3,26.6,-59.2,15.7,-55.7,1.8,-56.6,-3.6,-55.6,-9.6,-56.4,-9.1,-61.2,-10.8,-65.8,-13.1,-68.6,-17,-69.7,-20.5,-68.4,-22.7,-65.8,-23.3,-63.6,-23.2,-55.9,-28.9,-56.3,-38.4,-53.7,-39,-58.4,-41,-61.5,-46.8,-64.2,-54.4,-70.3,-59,-71.3,-65,-74.6,-71.7,-68.3,-78,-60.9,-82.3,-55,-87.3,-46.7,-90.5,-40.1,-94,-31.1,-96.6,-21.7,-98.1,-13.4,-93,-10.3,-89,-8.7,-85.1,-8.8,-81.8,-10.1,-75.6,-8.4,-71.7,-6.7,-67.5,-7.3,-64.5,-6.9,-61.8,-8,-59.8,-6.1,-57.5,-5.4,-49.9,-5.8,-45.3,-4.6,-36.2,-5.1,-26.3,-4.4,-21.6,-2.9,-15.9,1,-12.8,1.6,-6,6.9,-2.2,7.3,1.7,9.3,9.1,10.8,14,12.6,21.7,11,34,13.1,36.8,12.1,40.7,9.5,50.4,8,52.8,8.5,71,8.3,75,9.2,81.9,7.8,87.5,4.1,89.2,2.2,97.5,3.7,98.9,4.8,98.9,-4.9,98.3,-12.1,96.6,-21.7,94.7,-28.7,89.5,-42.3,84.9,-50.9,80.9,-57,75,-64.7,70,-70,62.8,-76.5,57,-80.9,50.9,-84.9,42.3,-89.5,31.1,-94],
  world: 'M327 156L335 150L333 153L330 156zM216 115L214 130L212 130L212 120zM305 113L315 132L315 138L312 145L308 147L303 146L301 142L299 143L300 140L298 142L294 138L281 143L279 142L279 138L277 132L278 127L284 124L289 118L292 118L295 114L299 115L298 119L302 122zM297 102L298 105L301 103L307 105L312 113L307 110L305 112L300 111L300 107L296 105L295 104L296 103L293 102zM288 99L287 100L284 100L284 102L286 101L285 103L286 107L284 104L283 107L283 100zM270 108L267 106L260 94L268 100L270 104zM281 98L282 99L280 105L274 104L273 101L274 98L280 92L283 94zM98 79L97 79L96 79zM100 79L104 77L105 78zM92 73L96 74L100 76L97 77L93 73L90 74zM304 51L302 58L298 61L294 60L295 61L293 63L292 61L295 58L298 58zM117 40L119 42L120 45L114 44L118 39zM167 30L167 34L172 37L171 39L165 41L167 39L165 38L166 37L167 36L164 33zM156 21L157 23L152 25L147 22zM340 23L338 23L339 26L324 29L323 35L318 39L317 33L325 26L321 28L318 27L316 30L304 30L298 35L302 36L304 38L301 45L290 53L292 59L289 59L288 53L284 54L285 52L281 54L282 56L286 56L283 59L285 63L285 67L279 73L274 76L272 75L270 77L273 84L269 90L265 85L264 90L267 94L268 99L266 97L263 91L262 80L259 81L256 73L252 75L246 82L245 88L243 91L239 75L237 76L233 70L224 70L223 68L219 67L217 64L215 65L219 72L223 69L226 74L222 80L211 85L210 80L203 65L202 67L201 65L205 78L210 87L212 88L218 86L218 88L215 96L207 106L208 120L203 124L203 129L194 141L187 141L184 133L181 121L183 111L178 102L179 97L178 95L176 95L173 93L162 95L158 91L153 83L155 72L164 58L179 56L180 56L180 60L188 64L190 61L202 63L204 57L196 57L195 53L202 50L209 51L205 46L207 44L203 45L204 47L202 47L199 45L196 50L197 51L191 52L193 55L191 57L188 51L182 46L182 48L187 52L186 52L185 55L178 47L173 49L168 57L162 56L161 49L169 48L169 45L166 42L178 36L178 32L180 31L179 34L180 36L189 35L190 32L193 32L192 30L198 29L190 28L190 25L194 23L193 22L187 25L186 27L188 29L185 33L182 34L180 29L175 30L175 26L188 17L197 15L209 20L206 22L201 21L205 24L205 23L212 21L211 18L214 19L214 21L221 18L227 19L227 17L235 19L233 16L236 13L239 14L238 15L240 19L237 21L238 21L241 19L239 15L241 13L242 15L247 15L246 12L269 8L278 10L273 12L290 12L294 16L302 15L303 13L322 17L339 17L340 18zM0 18L5 21L10 22L7 24L1 21L0 23zM80 14L88 20L89 17L92 17L93 20L82 26L81 30L83 32L92 35L95 39L96 38L95 35L98 33L96 30L96 26L100 26L104 27L106 31L109 28L117 38L113 40L107 40L103 45L109 42L109 45L114 46L108 48L108 47L109 46L107 47L103 49L104 51L99 53L99 55L98 56L98 54L98 58L93 63L94 70L91 65L79 67L78 74L79 77L83 78L85 75L88 75L86 82L91 82L91 87L93 90L95 89L97 90L102 86L102 90L104 86L106 88L112 88L116 93L122 96L122 101L132 104L136 107L137 109L133 116L131 127L125 130L119 142L115 141L116 145L108 150L110 152L106 155L108 158L105 161L106 163L103 165L99 163L99 159L100 157L99 156L101 151L100 152L104 124L98 118L93 108L95 104L94 102L97 96L96 91L94 92L89 89L87 85L72 79L62 62L67 73L64 71L59 61L56 59L53 52L52 43L54 44L54 42L50 40L43 31L31 28L27 30L28 27L20 34L14 35L22 30L17 30L13 27L18 23L11 22L17 21L13 19L22 15L41 18L49 16L67 20L70 18L79 20L81 18L79 17zM62 13L68 15L68 13L69 13L75 17L63 19L59 17L64 16L57 15zM86 13L102 15L107 18L105 18L112 21L110 23L106 21L109 25L105 24L108 26L97 24L100 22L101 19L95 17L85 15zM61 13L54 16L51 15L53 12L52 12zM61 9L70 10L59 11zM224 16L219 14L223 11L235 9L225 12L222 14zM78 9L86 10L95 11L85 11zM180 5L190 6L185 9zM83 3L89 6L84 7L79 5zM84 3L112 2L97 6L99 7L94 9L85 9L87 7L90 8L87 7L90 6L88 4L93 4zM111 3L150 2L140 2L158 3L151 5L153 5L151 6L153 8L150 9L152 12L147 14L149 16L146 15L145 16L149 17L132 22L129 29L124 28L121 24L119 20L122 17L118 17L121 16L117 15L118 14L115 10L105 10L103 8L107 8L101 7L108 6L106 5z',
};

const CEM = ll(-82.3986, 23.1231), GATE = [CEM[0] + .03, CEM[1] + .31], CHAPEL = [CEM[0] + .03, CEM[1] + .02], CHURCH = ll(-82.4411, 23.1057), TOWER = ll(-82.3841, 23.1429), WEB = [28, -51.7];
const HOUSE = ll(-81.052, 24.7272), MND = ll(-81.1238, 24.7066), io = (x, y) => [MND[0] + x, MND[1] + y], GUANA = ll(-82.6881, 22.9306), WORLD = [-72, 30];
const DOWN = 60, SCOUR = 73; // the chapter El Capitolio falls in, and the epilogue

// The mound of Iowa, seen from above. It loses its edge as the sea takes it: [from chapter, how much is left, how much of the farm side is left]
const RIM = (() => { const q = rnd(8123), n = 46; return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI; return [a, .46 + (q() - .5) * .07 + .05 * Math.cos(2 * a)]; }); })();
const WEAR = [[38, 1, 1], [42, .97, .62], [46, .86, .5], [47, .7, .42], [48, .34, .3]];
const mound = (ch, grow = 0) => { const [, k, f] = [...WEAR].reverse().find(w => w[0] <= ch) || WEAR[0]; return RIM.map(([a, r]) => { const s = Math.cos(a) > -.1 && Math.sin(a) < -.05 ? f : k; return io((r * s + grow) * Math.cos(a), (r * s + grow) * Math.sin(a)); }); };

const HOODS = [
  { id: 'cem', lab: [[7, 'Park full of mobs'], [10, 'Colón Cemetery'], [15, 'Ghommid village']], x: CEM[0] - .42, y: CEM[1] - .33, w: .84, h: .66, at: [[CEM[0], CEM[1] - .22]], ch: 7, col: '#7a4bd8', conf: 'b', shape: rect(...CEM, .82, .64), why: [[7, 'One street over from the café.'], [10, 'Named in the book, and real. Drawn at its real size, about 800 by 600 metres.']], notes: [
    [7, 'Donut can see dozens of person-sized mobs in it.'],
    [10, 'A big rectangle, several blocks wide, full of fog. The memory ghosts vanish at the gate, so it is off limits to them, like the hall they started in.'],
    [10, 'It is a town in disguise: a ghommid settlement gone bad. Everything in it is undead and most of it is level 30.'],
    [10, 'Spirit boxes on the ground are traps. Touch a ghommid with bare skin and you freeze.'],
    [14, 'After dark they glow blue, scream and move faster. A paved street under the fog runs straight from the gate to the chapel.'],
    [15, 'The quest is done and the townsfolk are themselves again.'],
    [17, 'The tombs have turned into shops.']] },
  { id: 'web', lab: [[8, 'Swamp under a web']], x: WEB[0] - 2.4, y: WEB[1] - .9, w: 4.8, h: 2.4, at: [[WEB[0], WEB[1] + 1.1]], out: 1, ch: 8, col: '#18d8e0', conf: 'w', shape: poly([[-2.4, -.5], [-1.2, -.75], [.4, -.85], [2, -.7], [2.5, .2], [1.9, 1.3], [.5, 1.7], [-1.2, 1.4], [-2.3, .6]].map(([a, b]) => [WEB[0] + a, WEB[1] + b]), true), why: [[8, 'On the south coast, near the mouth of the big bay. That fits the marshes on its north side.'], [26, 'The web is on the north side of a road that runs east with the sea to the south.']], notes: [
    [8, 'Samantha says you cannot miss it. The web covers everything.'],
    [24, 'Marsh on both sides of the road, in some kind of nature reserve.'],
    [26, 'Thick white strands like spun sugar, full of crab shells and bones. A moped hangs upside down ten feet up.'],
    [26, 'Fire and Donut\'s magic missile cut it.']] },
  { id: 'iow', lab: [[38, 'Wall of earth'], [41, 'A piece of Iowa'], [48, 'What is left of Iowa']], x: MND[0] - .5, y: MND[1] - .5, w: 1, h: 1, at: [[MND[0] - .1, MND[1] - .3]], out: 1, ch: 38, col: '#ff8000', conf: 'w', get shape() { return poly(mound(CH), true); }, why: [[38, 'A few miles west of the house along the road.'], [39, 'At the very end of the island. It covers the road and the start of the next bridge.']], notes: [
    [38, 'The key was in Iowa and the squad was in Florida, so somebody tore the ground out of Iowa and dropped it here. It is wider than the island and goes up out of sight.'],
    [39, 'About 700 feet to the top, on the side that can be climbed.'],
    [41, 'Dallas County, Iowa: a street of farmhouses, half a turkey farm and a thin trailer park, all wet with melted snow.'],
    [41, 'The sea eats the bottom while the top slides off. It has a day at most.'],
    [44, 'Zombie farm animals wander the whole north side and drop off the edge.'],
    [48, 'Gone, apart from a ramp of dirt they walk down.']] },
];
const PLACES = [
  { id: 'cap', kind: 'down', ll: [-82.3596, 23.1353], ch: 1, big: 1, out: 1, f: 1.3, lab: [[1, 'El Capitolio'], [DOWN, 'El Capitolio, fallen']], conf: 'b', why: [[1, 'Named by the game, and real. Everything on this map is measured from here.']], plan: 'cap', notes: [
    [1, 'Cuba\'s old capitol. The floor starts in its long marble hall, under arched windows and a huge dome, with Christmas ribbons on the lamps.'],
    [1, 'One of the area\'s two stairwells is already here, behind a locked door at the end of the hall.'],
    [4, 'Outside is a tall flight of stone steps, a busy two-lane road and old Spanish buildings in every color.'],
    [4, 'Carl rings the stairwell with alarm and teleport traps before he goes.'],
    [52, 'The traps go off the moment the last phase starts. Somebody is waiting here.'],
    [56, 'It is Ren, with what is left of her squad.'],
    [58, 'Quan comes for the stairs with both keys. Donut fights a hundred duendes in a wood miles away so that Carl can bring her cards in here. Quan dies.'],
    [58, 'The fight cracks the wall round the stairwell. Five minutes until the door fails.'],
    [59, 'The door goes, and one key goes with it. Ren gives Carl everything she has, including her pet, and stays behind.'],
    [60, 'Her wrist bomb brings the dome down.']] },
  { id: 'par', kind: 'mob', ll: [-82.3802, 23.1444], ch: 4, f: 1.2, lab: [[4, 'Park with a stone trench']], conf: 'w', why: [[4, 'A small park on a rise above the coast road. The trench and the marker match the garden of the Hotel Nacional.']], notes: [
    [4, 'The first mob of the floor is The Experience, level 55: a dog with a man\'s head and a red beret. Donut keeps the beret.'],
    [5, 'Three crawlers from the other stairwell walk up: Paz in heavy armor, Anton in a cape, and a cat woman called Sister Ines.']] },
  { id: 'ser', kind: 'mob', ll: [-82.392, 23.170], ch: 4, f: 2, lab: [[4, 'Something in the sea'], [55, 'Where the serpent was']], conf: 'g', why: [[4, 'Out in the water, seen from the park.']], notes: [
    [4, 'Something long breaks the surface and goes under again.'],
    [55, 'Most likely Madre de Aguas, a level 125 city boss. Sister Ines hunted a giant snake for days and could not quite flag it.']] },
  { id: 'sea', kind: 'mob', ll: [-82.3764, 23.1434], ch: 6, big: 1, f: 1.2, lab: [[6, 'Monk seals\' beach']], conf: 'w', why: [[6, 'A quarter of a mile east of the park along the shore.']], notes: [
    [6, 'Rocks, and a lot of shouting. The seals are level 70 and do kung fu.'],
    [6, 'They guard the shore from the red land crabs, who need the sea to breed. The quest wants you to pick a side.'],
    [6, 'A picket called Yago becomes Sister Ines\'s first card.'],
    [6, 'Paz says the real crabs cross on the other side of the island, at the Bay of Pigs.'],
    [7, 'Donut gets the next one, Geraldo.']] },
  { id: 'cub', kind: 'safe', ll: [-82.4056, 23.1268], ch: 7, big: 1, f: 1.2, lab: [[7, 'Cuba Libro café']], conf: 'b', why: [[7, 'The book gives the name, and there is a real café called that on the corner of 24th and 19th.']], notes: [
    [7, 'A small coffee shop that is a safe room. Both squads use it.'],
    [8, 'The practice arena opens here for the first time. Samantha calls in to say she has been eaten.']] },
  { id: 'due', kind: 'mob', ll: [-82.4022, 23.1296], ch: 7, f: 1.2, lab: [[7, 'Duendes']], conf: 'g', why: [[7, 'A few streets from the café.']], notes: [
    [7, 'A hundred or more hairy little gnomes on a heap of wrecked cars. Level 20, and all over the city.'],
    [10, 'More of them along one side of the cemetery.']] },
  { id: 'gat', min: 20, kind: 'gate', x: GATE[0], y: GATE[1], ch: 10, f: .55, lab: [[10, 'Cemetery gate']], conf: 'b', why: [[10, 'The only way in. The real arch is in the middle of the north side.']], notes: [
    [10, 'A great concrete arch over a thin road that runs into the fog. It locks behind them.'],
    [10, 'Paz knows the real place. The arch is right. The tall black fence is not there on the real Earth.'],
    [17, 'Open again. Sister Ines walks out through it alone.']] },
  { id: 'yel', min: 20, kind: 'safe', x: CEM[0] + .1, y: CEM[1] + .16, ch: 10, f: .55, lab: [[10, 'The Yellow Zone']], conf: 'w', why: [[10, 'Half a block and then a hundred metres or so inside the gate.'], [14, 'About a full city block short of the chapel.']], notes: [
    [10, 'A marble crypt with a neon sign over the door.'],
    [11, 'A straw-covered giant walks right in. He is Asojano, Lord of Smallpox, level 130. He wants his shrine mended, and says to come out after dark.'],
    [14, 'They leave at night behind a stun bomb, with Bomo dressed up like a tank.']] },
  { id: 'chp', kind: 'boss', bossCh: 15, pre: 'sign', x: CHAPEL[0], y: CHAPEL[1], ch: 10, big: 1, f: .55, lab: [[10, 'Chapel in the middle'], [14, 'Church of the Forgotten'], [15, 'Temple of Yemaya']], conf: 'b', why: [[10, 'The center of the cemetery, where the real chapel is.']], plan: 'shr', planCh: 14, notes: [
    [10, 'Nobody can sense what is inside it. The spire is the sort that goes with a Club Vanquisher.'],
    [14, 'Yellow, eight-sided and falling down. Seven broken shrines, one against every wall but the one with the door.'],
    [15, 'A thorn room. They may mend one shrine out of seven, and every choice hurts somebody. Bomo mends Yemaya\'s because Katia begs Carl to pick it.'],
    [15, 'Asojano goes down and Carl turns him into a card.'],
    [16, 'Ogun, the god Paz and Anton follow, comes to punish them. Anton dies. Paz is dying when Sister Ines flags him.'],
    [17, 'Yemaya and her friend Eileithyia hand out rewards. Bomo asks for his friend and is sent off to Larracos on the spot.']] },
  { id: 'van', min: 20, kind: 'club', x: CHAPEL[0] + .07, y: CHAPEL[1] - .05, ch: 15, f: .45, lab: [[15, 'Club Vanquisher door']], conf: 'b', why: [[15, 'A door inside the mended temple.']], plan: 'van', planCh: 18, notes: [
    [15, 'It appears as the walls knit back together. The healer they badly need is on the other side.'],
    [16, 'Followers of a god can go in. That means Carl, and not Donut.'],
    [18, 'Carl needs a healer for a disease that makes slugs burst out of him. A tiny cleric called Pater Coal takes him to a hidden temple first.'],
    [18, 'Pater Coal\'s blessing marks every step Carl takes outdoors. If he is nearly dead he can set fire to all of them at once.'],
    [56, 'He never saw the healer that day. He borrowed nearly a million gold and bought a ring that keeps the disease quiet.']] },
  { id: 'zoo', kind: 'sign', ll: [-82.4074, 23.1168], ch: 20, f: 1.2, lab: [[20, 'Zoo']], conf: 'w', why: [[20, 'The book only says a zoo, on the way south-west from the cemetery. This is Havana\'s old one.']], notes: [[20, 'The animals are part of the memory, not mobs.']] },
  { id: 'vit', kind: 'safe', x: -1.5, y: -13, ch: 20, out: 1, f: 6, lab: [[20, 'House with a bopca']], conf: 'g', why: [[20, 'On the southern outskirts of Havana.']], notes: [
    [20, 'Somebody\'s home, set up as a coffee shop. Vitasy the bopca is sour, but she knows where the nearest Desperado Club is.'],
    [21, 'From here they are taken out for the first meeting of the Faction Wars teams.']] },
  { id: 'des', kind: 'club', x: 6, y: -26, ch: 22, big: 1, out: 1, f: 6, lab: [[22, 'Desperado Club']], conf: 'g', why: [[20, 'A few kilometres on down the road from the house.'], [22, 'On the main street of a small town, about halfway to the swamp.']], plan: 'des', planCh: 31, notes: [
    [22, 'The way in is a piano bar with no customers. This door opens onto the middle floor: a big restaurant, a casino, and halls going off everywhere.'],
    [24, 'The voice in the hidden guild gives Carl a map of the club\'s secret passages. There is a potion market, some drug dens, and a few rooms with monsters in.'],
    [28, 'Katia has found one of the drug dens.'],
    [31, 'Carl builds a trap for Astrid, the assistant manager, in the passage behind the shops. A sealed door at the end has fifteen of something behind it.'],
    [32, 'Samantha strays into the casino, and a level 225 demon called Minge comes out of the Nothing after her.'],
    [32, 'Astrid dies in the kitchens.'],
    [33, 'Carl lets the things out from behind the sealed door. They kill the demon, and most of the middle floor goes with her.'],
    [34, 'Shut for repairs. Carl hires the dancers from the top floor as he leaves.'],
    [51, 'Carl is pulled into an office in here on Christmas morning. The builders are using hammers.']] },
  { id: 'top', kind: 'club', x: 6.35, y: -25.7, ch: 23, f: 2.5, lab: [[23, 'The club\'s top floor']], conf: 'w', why: [[23, 'One floor above the way in. Drawn beside the door so you can tap it.'], [32, 'The main stairs come up beside the casino.']], plan: 'top', notes: [
    [23, 'The strip club up here is a front. The last cubicle hides the door to the Guild of Suffering, which Carl can use because of his spider web tattoo.'],
    [32, 'The staff corridor behind the dance floor has a liaison\'s empty office, and a vent near the ceiling that is the way into Astrid\'s.'],
    [32, 'A stall in the women\'s room hides a stairway between the floors.'],
    [34, 'Two of the dancers turn out to be Astrid\'s sons. They go into the guild to settle things with their father.']] },
  { id: 'dsr', kind: 'safe', x: 5.75, y: -26.2, ch: 22, f: 2.5, lab: [[22, 'Safe room next door']], conf: 'b', why: [[22, 'Right beside the club.']], notes: [[22, 'Close enough that Mordecai can walk to the club for supplies.']] },
  { id: 'bat', kind: 'mob', x: 13, y: -43, ch: 24, out: 1, f: 6, lab: [[24, 'Bats']], conf: 'g', why: [[24, 'Near the south coast, about an hour short of the crabs.']], notes: [[24, 'A battle that drops nothing useful. Donut spends her new hovers showing off.']] },
  { id: 'crb', kind: 'mob', x: 22.6, y: -51.05, ch: 24, big: 1, out: 1, f: 4, lab: [[24, 'Crab crossing']], conf: 'w', why: [[24, 'The road has turned east. The sea is half a mile to the south.']], notes: [
    [24, 'A pile-up that goes on and on round a bend. Past it, thousands of red crabs as big as pigs cross from the north side to the south.'],
    [24, 'The seals are spread along the north coast. The crabs have all come south to go round the island behind them.'],
    [25, 'Raul, level 70, sits on a crashed truck giving himself a pep talk. Donut drops him into it through a hole, and he becomes a card.'],
    [25, 'It takes another hour for the rest to get across.'],
    [25, 'Sister Ines has already warned the seals. The surprise is off.']] },
  { id: 'shi', kind: 'boss', bossCh: 26, pre: 'mob', x: WEB[0], y: WEB[1], ch: 8, big: 1, out: 1, f: 4, lab: [[8, 'Shi Maria'], [26, 'The Bedlam Bride']], conf: 'w', why: [[8, 'In the swamp by the mouth of the big bay.'], [26, 'She comes out to the edge of the road to meet them.']], notes: [
    [8, 'Samantha\'s new friend is a demigod, a mage and a spider. She has also swallowed Samantha.'],
    [20, 'Samantha is out again, but wrapped up in the web.'],
    [26, 'Level 140 city boss. A huge pale spider with a human head and a fifth eye that blinds people or sends them mad.'],
    [26, 'She agrees to become a card if they take her down to Larracos. Carl does not trust any of it.']] },
  { id: 'cig', kind: 'mob', x: 19.8, y: -47.5, ch: 27, out: 1, f: 5, lab: [[27, 'La Ciguapa']], conf: 'w', why: [[27, 'Just past the marsh on the way back north.']], notes: [[27, 'A hairy woman with backward feet, asleep in the leaves under a kapok tree. Mongo eats her before anyone can flag her.']] },
  { id: 'pah', kind: 'safe', x: 8.5, y: -32, ch: 27, out: 1, f: 6, lab: [[27, 'Roadside safe room']], conf: 'g', why: [[27, 'On the way back north, about an hour short of the club.']], notes: [[27, 'Run by a friendly bopca called Pahzi. The announcement they hear in here explains the rest of the floor.']] },
  { id: 'wld', kind: 'world', x: WORLD[0], y: WORLD[1], ch: 1, big: 1, out: 1, f: 40, lab: [[1, 'Everyone else']], conf: 'b', why: [[1, 'The rest of the planet. Parked in the Gulf so you can tap it.']], plan: 'wld', notes: [
    [1, 'Imani and Elle picked the western United States and woke up in an indoor water park. Katia is in Iceland, Florin in Ecuador, and Li Na in a Beijing building with hundreds of others.'],
    [1, 'Prepotente went to the Bahamas, where the book Carl bought would have been useful.'],
    [11, 'Katia\'s squad is in Reykjavik, and it is snowing.'],
    [38, 'New places. Elle has Belgium, Imani Detroit, Florin eastern Nigeria, Prepotente northern Italy and Li Jun somewhere inland in China. Katia was sent to Ukraine and got Da Nang.'],
    [47, 'The fights for the keys are full of people\'s own families.'],
    [52, 'Everyone with a key is put back where they began. Imani has none, and is sent to Cuba.'],
    [55, 'Lucia Mar is in Beijing, and it is a slaughter.'],
    [57, 'She has killed half the squads there that have no key.'],
    [61, 'Zombies and demons are now a problem on every coast on Earth.'],
    [63, 'Lucia leaves five upgrades behind that join safe room doors together. Most of the guild walks into Cuba.'],
    [SCOUR, 'The hole in the sky spreads out from Cuba. The far side of the world still has a few days.'],
    [SCOUR, 'Agatha\'s last night outside, before all this began, was spent in Wenatchee, in Washington state. Parvati, another of her kind, was in Mumbai, where the people setting up the crawl had already landed.']] },
  { id: 'jes', kind: 'down', ll: [-82.4411, 23.1057], ch: 4, big: 1, out: 1, f: 1.4, lab: [[4, 'The other stairwell'], [52, 'Sister Ines\'s church'], [60, 'Iglesia de Jesús de Miramar']], conf: 'b', why: [[4, 'In Miramar, about six miles from the start.'], [60, 'Named at last, and real. It stands on Fifth Avenue.']], plan: 'chu', planCh: 64, notes: [
    [4, 'Bomo can sense both stairwells. This one is still in the city, near the coast.'],
    [5, 'Paz, Anton and Sister Ines began here.'],
    [52, 'Imani is put here with no key, and so is Quan. She gets through the safe room door before he can start a fight.'],
    [60, 'Demons turn up, and they answer to Sister Ines.'],
    [62, 'Imani clears them out with slugs that Carl has been breeding in the guild. You had to be there.'],
    [63, 'Grass in front, then the coast road, then the sea.'],
    [64, 'Chris and Zhang take the church apart without touching the temples, then dig a channel under the stairwell.'],
    [72, 'Carl, Donut and Imani wait underneath, on a painted X. The sky opens, and up they go.']] },
  { id: 'tem', kind: 'club', x: CHURCH[0] + .09, y: CHURCH[1] + .05, ch: 60, f: .6, lab: [[60, 'Club Vanquisher door']], conf: 'g', why: [[60, 'In a separate temple on the church grounds.']], notes: [
    [60, 'A ram cleric keeps opening the door, killing a few zombies and shutting it again. It only brings more.'],
    [64, 'It belongs to a sea goddess called Kuraokami. There is a second temple on the grounds too, to Ibeji.']] },
];
PLACES.push(
  { id: 'rob', kind: 'stairs', x: HOUSE[0], y: HOUSE[1], ch: 38, big: 1, out: 1, f: 1.6, lab: [[38, 'Old Victorian house']], conf: 'g', why: [[38, 'The book says the Florida Keys, about the middle, on a narrow island. Which island is a guess.'], [39, 'This one has a bridge and a long road to Key West at its western end.']], notes: [
    [38, 'A creaking old mansion with a safe room door, a washroom and a Christmas tree with no lights. The road and the beach are right outside.'],
    [38, 'Donut is dropped in alone and has to fight first. Robert the Human, level 40, brings a doll and a stuffed dog. Mongo bites him before it gets going.'],
    [38, 'He has the first of nine tokens, and the sailor hat Donut wears from now on.']] },
  { id: 'lot', kind: 'mob', ll: [-81.0605, 24.7236], ch: 38, f: 1.2, lab: [[38, 'Number two']], conf: 'w', why: [[38, 'In a parking lot by the road, a little way west of the house.']], notes: [[38, 'A Babababoon in a Santa hat, level 45, frozen until they get close. One bomb.']] },
  { id: 'lsf', kind: 'safe', ll: [-81.0618, 24.7246], ch: 38, f: 1.2, lab: [[38, 'Safe room']], conf: 'b', why: [[38, 'On the same parking lot.']], notes: [[38, 'Next to the shut club.']] },
  { id: 'dfl', kind: 'club', ll: [-81.0630, 24.7234], ch: 38, f: 1.2, lab: [[38, 'Desperado Club, shut']], conf: 'b', why: [[38, 'On the same parking lot.']], notes: [[38, 'Closed for emergency renovations, like every other door to it.']] },
  { id: 'op3', kind: 'mob', ll: [-81.0745, 24.7190], ch: 39, f: 2, lab: [[39, 'Number three']], conf: 'w', why: [[39, 'Under a street light on the road west. The spacing is a guess.']], notes: [[39, 'Some kind of turtle, level 50, on its own.']] },
  { id: 'op4', kind: 'mob', ll: [-81.0880, 24.7156], ch: 39, f: 2, lab: [[39, 'Number four']], conf: 'w', why: [[39, 'Next along the same road.']], notes: [[39, 'Brings two bodyguards so that Carl cannot simply throw a bomb. It does not help.']] },
  { id: 'op5', kind: 'mob', ll: [-81.1010, 24.7120], ch: 39, f: 2, lab: [[39, 'Number five']], conf: 'w', why: [[39, 'Next along the same road.']], notes: [[39, 'Two bodyguards again. Nobody has played a card yet.']] },
  { id: 'ref', kind: 'mob', ll: [-81.1165, 24.7087], ch: 39, big: 1, f: 1, lab: [[39, 'Number six']], conf: 'b', why: [[39, 'At the foot of the wall of earth, by a lit sign with the distance to Key West.']], notes: [
    [39, 'A Reef Explorer in a ghostly diving suit, level 65, with four swordfish on legs who throw themselves like spears.'],
    [39, 'The first fight that needs the whole deck. Donut plays Lazarus-A-Bang-Bang, who is two of her old cards melted into one.']] },
  { id: 'shk', kind: 'safe', ll: [-81.0830, 24.7180], ch: 40, big: 1, f: 1.6, lab: [[40, 'Shrimp shack']], conf: 'w', why: [[40, 'By the road, a good walk back from the mound.']], notes: [
    [40, 'They sleep for two hours in a chair.'],
    [48, 'The whole guild has moved Christmas into Carl\'s safe room.'],
    [49, 'Carl slips out of the party and rides north alone.']] },
  { id: 'vis', min: 14, kind: 'mob', x: io(.3, .1)[0], y: io(.3, .1)[1], ch: 41, f: .55, lab: [[41, 'Number seven']], conf: 'b', why: [[41, 'On the roof of the farmhouse to the right as you come over the edge.']], notes: [
    [41, 'The Visitor, level 70, and its giant moths. It hates Carl\'s cloak so much that it forgets to play.'],
    [41, 'Carl blows the roof off, and the driveway leaves with the truck still on it. Donut\'s giant Yule Cat does the rest.']] },
  { id: 'sil', min: 14, kind: 'sign', x: io(.4, -.1)[0], y: io(.4, -.1)[1], ch: 41, f: .55, lab: [[41, 'Silo'], [42, 'Where the silo stood']], conf: 'w', why: [[41, 'On the farm to the left, much too close to the edge.']], notes: [[41, 'It goes over as they reach the barn.']] },
  { id: 'brn', min: 14, kind: 'mob', x: io(.2, -.16)[0], y: io(.2, -.16)[1], ch: 41, big: 1, f: .55, lab: [[41, 'Turkey barn'], [42, 'Turkey barn, over the edge']], conf: 'b', why: [[41, 'In the middle of the farm, to the left of the street.']], plan: 'brn', notes: [
    [41, 'As big as an aircraft hangar and much longer, with tens of thousands of white turkeys in it. The heaters are still on.'],
    [41, 'Two opponents at once. Number eight is one of the turkeys and flies up to the rafters. Number nine is an ogre covered in spikes.'],
    [42, 'The turkey is Tom, level 75. The ogre is Sharp-Elbows, level 80.'],
    [42, 'The heat sets off Carl\'s bombs early. Tom\'s dead flock gets up again. Then the whole barn tips and slides into the sea.'],
    [42, 'Sharp-Elbows whispers that when they are not here they are somewhere else, being kept hungry.']] },
  { id: 'trl', min: 14, kind: 'boss', bossCh: 46, pre: 'sign', x: io(-.2, .1)[0], y: io(-.2, .1)[1], ch: 43, big: 1, f: .5, lab: [[43, 'Trailer and a vending machine'], [46, 'The key fight']], conf: 'w', why: [[43, 'Up the street from the barn, in the trailer park.']], plan: 'trl', planCh: 45, notes: [
    [43, 'Nine tokens in the machine opens the door. Donut would like to do this one on her own.'],
    [44, 'Carl knows the motorcycle in the yard. This is where his father ended up.'],
    [44, 'The yard is dry and full of flowers. This one patch was cut from the summer before and dropped in.'],
    [45, 'For forty minutes it is only a memory. Carl\'s father is dying in the front room, and Carl learns he had a little brother called Asher.'],
    [45, 'Carl takes everything that is not nailed down, and burns it.'],
    [46, 'What comes out of the fire is a level 125 hydra with nine heads, and most of them are people Carl or Donut knew.'],
    [47, 'The key is for El Capitolio.']] },
  { id: 'was', kind: 'x', ll: [-81.0790, 24.7012], ch: 48, f: 1.6, lab: [[48, 'Beach of the dead']], conf: 'g', why: [[48, 'Along the shore on the walk back. The side facing Cuba is a guess.']], notes: [
    [48, 'A mile of dead seals and crabs, with their gold and gear. They died off Cuba and should not have been able to wash up here.'],
    [52, 'More come in, and Carl goes back for them.']] },
  { id: 'gas', kind: 'sign', ll: [-80.4795, 25.4500], ch: 50, out: 1, f: 3, lab: [[50, 'Gas station']], conf: 'w', why: [[50, 'At the southern edge of Homestead, a few blocks from the shelter.']], notes: [
    [50, 'Closed for Christmas. Carl breaks in for a map and some jerky.'],
    [50, 'There is an old bloodhound asleep in the back, part of the memory, left to guard the place.'],
    [51, 'Carl asks to be put back here so he can say hello to the dog again.']] },
  { id: 'she', kind: 'sign', ll: [-80.4760, 25.4570], ch: 49, big: 1, out: 1, f: 3, lab: [[49, 'The Shepherd\'s House']], conf: 'w', why: [[49, 'The flyer says Homestead, right at the top edge of the area.'], [50, 'Among fruit packing plants near the south end of town.']], plan: 'she', planCh: 50, notes: [
    [49, 'A flyer for a homeless shelter arrives from Carl\'s sponsor. Christmas breakfast, 7 AM ringed in red. No pets.'],
    [50, 'On the outside wall, under the graffiti, three lines in the aliens\' own language say to look for the man in the red hat.'],
    [51, 'He goes by Paulie, and he has made the same speech every morning for months. He starts telling whoever may be listening how to shut something off.'],
    [51, 'Carl is pulled out before he hears what.']] },
  { id: 'hil', kind: 'stairs', x: GUANA[0], y: GUANA[1], ch: 52, big: 1, out: 1, f: 6, lab: [[52, 'San Hilarión church']], conf: 'b', why: [[52, 'The game names the church, almost fifty kilometres south-west of El Capitolio.'], [53, 'The town is Guanajay, and it is real.']], notes: [
    [52, 'Key holders are dropped at random. Carl, Donut and Mongo land here just after midnight on December 26.'],
    [52, 'Five squads are in Cuba now, and two of them have a key.'],
    [53, 'A small town with nobody awake. There is a pile-up just to the north with duendes on it.']] },
  { id: 'cho', kind: 'mob', ll: [-82.527, 23.0745], ch: 54, out: 1, f: 4, lab: [[54, 'The singing beach']], conf: 'w', why: [[54, 'On the shore just north of the road, about five miles west of the church.']], notes: [
    [54, 'Sister Ines stands on the head of a giant snake, reciting. Seals sing, crabs dance, and half of them are zombies.'],
    [55, 'The zombie plague came off the Iowa farm, by way of one turkey and one fish.'],
    [55, 'When Carl snatches Sister Ines away, about a hundred full-sized demons are left loose on this beach.']] },
  { id: 'agu', kind: 'boss', ll: [-82.523, 23.0575], ch: 55, big: 1, out: 1, f: 4, lab: [[55, 'Madre de Aguas']], conf: 'w', why: [[55, 'On the road where Carl and Donut are waiting. Everything lands within a quarter of a mile of them.']], notes: [
    [55, 'Samantha was meant to bring back one nun. She brings the snake, the seals, the crabs and most of the fish.'],
    [55, 'The snake is a level 125 city boss, and it has been bitten.'],
    [56, 'Quan drops in from above. He forces a Flee card out of Sister Ines and then out of Donut, and leaves with both keys.'],
    [58, 'The snake dies, gets up, and a prince of Sheol called Amayon is stuck inside it.']] },
  { id: 'wod', kind: 'sign', x: -12.7, y: -6.1, ch: 56, out: 1, f: 3, lab: [[56, 'Dark swampy wood']], conf: 'g', why: [[56, 'Wherever the Flee card threw them.'], [57, 'Five kilometres from the church and fifteen from El Capitolio, a few blocks from the edge of the city.']], notes: [
    [56, 'Trees, mud and the dark, with duendes all round.'],
    [57, 'Donut stays here to fight duendes. Any card she plays can be sent to Carl through his teleport traps.'],
    [60, 'It takes three throws to get Samantha back here and bring Donut out.']] },
  { id: 'foc', kind: 'boss', ll: [-82.3841, 23.1429], ch: 60, big: 1, out: 1, f: 1.2, lab: [[60, 'FOCSA building'], [72, 'FOCSA building, fallen']], conf: 'b', why: [[60, 'The book gives the name. It is real, the tallest building in Cuba.']], plan: 'foc', planCh: 65, notes: [
    [60, 'The demon stands on the roof in the snake\'s body, pouring fire into the sky. Sister Ines has some hold over it.'],
    [61, 'He is building a doorway home, and it needs a great many souls.'],
    [64, 'Green and tan, and shaped like a Y.'],
    [65, 'Shops round the bottom, then a painted lobby, then thirty-two floors of stairs. Louis kills Sister Ines on the top corridor.'],
    [66, 'Her patron comes for whoever did it: Ysalte, the Vinegar Bitch, level 250. The top of the building comes off, and Amayon stands up in the street at his full size.'],
    [67, 'The last card battle. Five decks against two, for ten minutes.'],
    [69, 'Paz blows himself up on Ysalte\'s neck. She is dead.'],
    [71, 'Donut\'s spare card melts Carl and Shi Maria together for three minutes. She leaves an eye on his chest.'],
    [72, 'Everyone gets out through a hole, and the building falls down behind them.']] },
  { id: 'rau', kind: 'sign', ll: [-82.3862, 23.1462], ch: 68, f: .8, lab: [[68, 'Raul\'s beach']], conf: 'w', why: [[68, 'One block from the tower and across the highway.']], notes: [
    [68, 'Rocks covered in bodies. The portal needs the sea full of crabs again, so Raul has to do what the seals died trying to stop.'],
    [69, 'It works.']] },
);
PLACES.forEach(p => { if (p.ll) [p.x, p.y] = ll(...p.ll); });

const STORY = [
  [1, 'The floor opens in Havana. Donut had one stab at the globe and did not hit what she was aiming for.', 'cap'],
  [1, 'It is December 10, and Earth is still there, going about its Christmas shopping.', 'cap'],
  [4, 'Out into the streets, dodging ghosts, then west along the seafront to find the other stairwell.', 'par'],
  [5, 'The squad from that stairwell finds them first.', 'par'],
  [6, 'One seal, one card, and a war to stay out of.', 'sea'],
  [7, 'A safe room, and a park next door that is full of something.', 'cub'],
  [8, 'Samantha has rolled all the way to the south coast and been eaten.', 'shi'],
  [10, 'The park is a cemetery, and it locks.', 'gat'],
  [11, 'A forgotten god asks for help from the wrong side of the door.', 'yel'],
  [12, 'A trip out to a talk show. Donut goes first, and then they want Carl\'s childhood.'],
  [13, 'The host slips Carl a message in code, and is banned for it.'],
  [14, 'A run through the fog to the chapel.', 'chp'],
  [15, 'Seven shrines, one choice.', 'chp'],
  [16, 'Anton dies, and Paz is turned into a card.', 'chp'],
  [18, 'Carl visits the other club.', 'van'],
  [19, 'Katia is wearing the crown that means only one of her and Donut can leave the next floor. She has a way out, but someone has to die first.'],
  [20, 'South out of the city.', 'vit'],
  [22, 'The club, and a card nobody else wanted.', 'des'],
  [23, 'Carl goes to the strip club on business.', 'top'],
  [25, 'A crab trap.', 'crb'],
  [26, 'Samantha is free, and the spider comes too.', 'shi'],
  [27, 'They hear what the next two weeks were for.', 'pah'],
  [29, 'Hours of practice. Most of the cards cannot stand each other.', 'dsr'],
  [31, 'Samantha is let into the club to make trouble, and Carl goes to work behind the shops.', 'des'],
  [32, 'The plan to kill Astrid goes wrong in every way it can, and works.', 'des'],
  [36, 'Odette will not be on their side of Faction Wars. She is coming down as a goddess.'],
  [37, 'Donut has to choose the next place on her own. She picks Miami.'],
  [38, 'The game says Iowa and delivers Florida. Then it delivers Iowa too.', 'rob'],
  [39, 'Six tokens before breakfast.', 'ref'],
  [41, 'Up the mud in daylight.', 'vis'],
  [42, 'Turkeys.', 'brn'],
  [45, 'Carl and his father.', 'trl'],
  [46, 'The keeper of the key.', 'trl'],
  [48, 'Christmas, more or less.', 'shk'],
  [50, 'A ride through the dark to a shelter in Homestead.', 'she'],
  [52, 'Back to Cuba, a long way from the door.', 'hil'],
  [54, 'The seals are singing.', 'cho'],
  [55, 'Everything lands on the road at once.', 'agu'],
  [56, 'Quan takes both keys.', 'wod'],
  [58, 'Quan dies a few feet from the stairs he came for.', 'cap'],
  [59, 'Ren gives everything away and stays.', 'cap'],
  [60, 'One key left, and Sister Ines wants nobody to use it.', 'jes'],
  [62, 'Carl works out how to get everybody down with no keys at all.', 'foc'],
  [63, 'The guild arrives through Imani\'s door.', 'jes'],
  [65, 'Up the tower.', 'foc'],
  [67, 'The last card battle, on what used to be the thirty-second floor.', 'foc'],
  [68, 'Carl jumps off, holding on to Samantha\'s pigtails.', 'rau'],
  [69, 'Every step Carl has taken since the cemetery catches fire.', 'foc'],
  [71, 'Carl and the spider share a body.', 'foc'],
  [72, 'The sky opens and they fall up into floor 9.', 'jes'],
  [SCOUR, 'Mercenaries pour in to finish the crawlers off. So does a garbage ship with fifty thousand of the crawl\'s survivors hidden in it, and they are on Carl\'s side.', 'wld'],
];

const RULES = [
  [1, 'This is a copy of Earth a few weeks before the collapse, playing back as it happened. Anything alive in it is a ghost, and the rest is solid.'],
  [1, 'Walk through someone and their clothes come off. They do not notice.'],
  [1, 'There were 293 places on offer, and 205 are in use. Each has two stairwells, and both are locked.'],
  [1, 'You can go 99 kilometres from where you start, but only six out to sea.'],
  [1, 'Monsters come from local stories. The further out you go, the harder they are.'],
  [1, 'Squads are five at most, and each has to find six monsters to go with it.'],
  [1, 'Get a monster under 5% health and stab it with your flag, and it turns into a card called a totem. Every squad has twenty flags and gets no more.'],
  [1, 'Whoever gets through may keep one card when the floor ends.'],
  [1, 'After fourteen days everybody goes somewhere else to win a key.'],
  [1, 'Things taken from Earth turn to dust when the floor ends.'],
  [4, 'Cars drive themselves until something blocks them, and then the rest pile in behind. Most roads are stuck within hours.'],
  [8, 'In a card battle the leader has four cards in hand and draws another every ten seconds. She cannot use magic or her inventory until the deck runs out.'],
  [8, 'You can only throw away one card every thirty seconds.'],
  [8, 'Totems fight for a minute or two and vanish. The other kinds of card boost them, trap them or change the rules.'],
  [8, 'Every safe room has a practice arena.'],
  [11, 'A monster can walk into a safe room. It is only thrown out when it attacks somebody.'],
  [27, 'Phase two starts at 12:01 on the morning of December 24. The leader has sixty seconds to pick a place. The key is ten to fifteen kilometres away, and there are forty-eight hours to get it.'],
  [27, 'Phase three starts at midnight on December 26. Squads with a key are dropped back in their first area. Squads without one are put in front of somebody else\'s door.'],
  [38, 'Nine opponents stand along the way, each with a numbered token. The tenth has the key.'],
  [40, 'They cannot be ambushed. Traps set round them vanish when the fight starts.'],
  [44, 'All nine tokens go in the machine. Walk away after that and you need nine more, and there are no more.'],
  [48, 'The AI has taken the crawl away from the people running it. It says it will stick to the rules.'],
  [52, 'A key opens one door, once, for one squad.'],
  [53, 'Keys cannot be given away. Lose a battle by playing a Flee card and your key goes to the winner. If you have two, the game picks which.'],
  [54, 'Demon eviction: so many have died that Sheol is full, and demons are thrown up into weak bodies. To get home they have to drag somebody down with them.'],
  [58, 'Damage the wall round a stairwell and the door can fail. Its key goes too.'],
  [61, 'Behind a broken door the stairwell is sealed in a box that nothing can open.'],
  [62, 'Carl\'s plan: clear away the building, dig under the box and wait for the demon\'s portal.'],
  [63, 'A rare upgrade lets a safe room open onto any door its owners have used on this floor.'],
  [72, 'The portal takes the box apart first, so anyone right below falls up into the stairs. It opens over Cuba and spreads round the world.'],
];

const CHECKS = [
  [4, 'odd', 'The book sends them six miles east to Miramar, then has them jog west with the sea on their right. Miramar is west of the old town, so west is the right one.'],
  [7, 'odd', 'The café is a few blocks in from the beach in the book. The real one is about three kilometres from the only spot on the seafront that fits the park.'],
  [10, 'fits', 'The café does have the cemetery almost next door, as the book says.'],
  [24, 'fits', 'Carl thinks the south coast must be near the edge of the area. It is only 50 kilometres from the start, but nobody can go more than six out to sea.'],
  [24, 'fits', 'The crabs cross from left to right and head for the sea. On a road running east that is south, where the sea is.'],
  [38, 'odd', 'The real Robert the Doll lives in Key West. This house cannot be there, because the road goes on west of it.'],
  [40, 'sum', 'The safe room on the parking lot and the one in the shrimp shack could be the same place. The book never says, so the map keeps both.'],
  [48, 'fits', 'Carl puts Cuba at a hundred miles or so from here. From the middle of the Keys it is about 110.'],
  [49, 'fits', 'He finds Homestead right on the northern limit. A 99 kilometre circle round the middle of the Keys ends right there.'],
  [49, 'odd', 'Louis guesses forty minutes by road. From the middle of the Keys it is nearer an hour and a half.'],
  [52, 'sum', 'Guanajay is 40 kilometres from El Capitolio in a straight line. The book\'s "almost 50" works by road.'],
  [57, 'odd', 'The wood is five kilometres from the church and fifteen from El Capitolio. The two doors are only nine apart, so fourteen is the most it can be.'],
  [60, 'fits', 'The church is 8.9 kilometres from El Capitolio, which is 5.6 miles. The book said about six.'],
  [61, 'odd', 'Two blocks from the tower, Donut says the ghommid village is two blocks away. The real cemetery is two and a half kilometres from it.'],
  [65, 'sum', 'The church to the tower is seven kilometres. They leave with an hour and a half on the clock and arrive with an hour left, on foot, with slugs.'],
  [72, 'sum', '38,532 crawlers came in and 33,804 are left as Carl goes down. That is 4,728 dead, and he was told to expect far worse.'],
];

// Where they went. WALK is the part Carl did on foot in Havana after Pater Coal's blessing, which is what burns in Ch 69.
const CAPX = [0, 0], CAFE = ll(-82.4056, 23.1268), ZOO = ll(-82.4074, 23.1168), PARK = ll(-82.3802, 23.1444), SEAL = ll(-82.3764, 23.1434), ALLEY = [CHURCH[0] + .22, CHURCH[1] + .16], SHACK = ll(-81.0830, 24.7180), FOOT = ll(-81.1165, 24.7087), AGU = ll(-82.523, 23.0575), CEMW = .47, CEMH = .38;
const WEST5 = [[-7.6, -2.75], [-6.7, -1.85], [-5.75, -1.05], [-5.2, -.75], [-4.75, -.35], [-3.6, .15], [-2.9, .5]];
const WALK = [[20, [GATE, [CEM[0] - .1, CEM[1] + CEMH], [CEM[0] - .55, CEM[1] + .25], [-4.75, -1.75], ZOO, [-5.2, -3], [-4.6, -4.4]]], [60, [CAPX, [-.7, -.12], [-1.4, -.2], [-2.1, -.15]]], [61, [[-2.1, -.15], [-2.35, .3], [-2.7, .6], ...[...WEST5].reverse(), ALLEY]], [65, [ALLEY, ...WEST5, [-2.62, .72], TOWER]], [68, [TOWER, [-2.62, 1.02], ll(-82.3862, 23.1462)]]];
const KEYS = [HOUSE, ll(-81.0605, 24.7228), ll(-81.0745, 24.7186), ll(-81.0880, 24.7152), ll(-81.1010, 24.7116), FOOT];
const ROUTE = [
  [1, [[.03, -.02], [.03, .06]]],
  [4, [[.03, .06], [.07, .5], [.02, 1.1], [-.35, 1.0], [-.86, .84], [-1.31, .72], [-1.72, .82], [-1.95, .92], PARK]],
  [6, [PARK, [-1.9, .95], SEAL]],
  [7, [SEAL, [-2.3, .55], [-3.2, .1], [-4.1, -.45], CAFE]],
  [10, [CAFE, [CEM[0] - CEMW, CEM[1] + CEMH], [CEM[0] - CEMW, CEM[1] - CEMH], [CEM[0] + CEMW, CEM[1] - CEMH], [CEM[0] + CEMW, CEM[1] + CEMH], [GATE[0], CEM[1] + CEMH], GATE, [CEM[0] + .1, CEM[1] + .16]]],
  [14, [[CEM[0] + .1, CEM[1] + .16], [GATE[0], CEM[1] + .12], CHAPEL]],
  [20, [CHAPEL, ...WALK[0][1], [-3.6, -7.5], [-2, -10.5], [-1.5, -13]]],
  [22, [[-1.5, -13], [1, -18], [4, -22.5], [6, -26]]],
  [24, [[6, -26], [8.5, -32], [11, -39], [13, -43], [16.5, -48], [19, -50.4], [22.2, -51]]],
  [26, [[22.2, -51], [25, -51.6], [WEB[0] - .4, WEB[1] - .3]]],
  [27, [[WEB[0] - .4, WEB[1] - .3], [22.2, -50.9], [19.8, -47.5], [11.2, -38.8], [8.5, -32]]],
  [30, [[8.5, -32], [6, -26]]],
  [38, KEYS.slice(0, 2)], [39, KEYS.slice(1)], [40, [FOOT, KEYS[4], KEYS[3], SHACK]],
  [41, [SHACK, KEYS[4], FOOT, io(.44, .03), io(.3, .02), io(.2, -.1)]],
  [42, [io(.2, -.1), io(.05, -.04)]], [43, [io(.05, -.04), io(-.1, .02), io(-.17, .06)]],
  [48, [io(-.17, .06), io(.2, .02), FOOT, ll(-81.098, 24.6925), ll(-81.0805, 24.6985), ll(-81.0765, 24.711), SHACK]],
  [49, [SHACK, KEYS[1], HOUSE]],
  [50, [HOUSE, ...pairs([-81.03, 24.7312, -80.97, 24.757, -80.93, 24.774, -80.86, 24.806, -80.80, 24.825, -80.73, 24.858, -80.64, 24.915, -80.56, 24.975, -80.50, 25.04, -80.44, 25.095, -80.40, 25.17, -80.44, 25.30, -80.4795, 25.45, -80.476, 25.457]).map(p => ll(...p))]],
  [51, [ll(-80.476, 25.457), ll(-80.4795, 25.45)]],
  [52, [[...GUANA], [GUANA[0] + .02, GUANA[1]]]],
  [54, [GUANA, [-31, -17], [-28.6, -13.4], [-24, -11.4], [-20, -10], AGU]],
  [56, [[-12.7, -6.1], [-12.6, -6.05]]],
  [58, [[-.05, .02], CAPX]],
  [60, WALK[1][1]], [61, WALK[2][1]], [65, WALK[3][1]], [68, WALK[4][1]], [69, [TOWER, [TOWER[0], TOWER[1] + .01]]],
  [72, [TOWER, ...[...WEST5].reverse(), ALLEY, CHURCH]],
];

// The rest of the world, for the plan on "Everyone else": [from, to, name, longitude, latitude, label dx, dy, anchor]
const ABROAD = [
  [1, 37, 'Imani, Elle', -123, 46.8, 4, -5, 'start'], [1, 37, 'Prepotente', -77.5, 25, 6, 1, 'start'], [1, 37, 'Carl and Donut', -82.4, 23.1, -5, 11, 'end'], [1, 37, 'Florin', -78.5, -.2, 6, 4, 'start'], [1, 37, 'Katia', -22, 64.1, 5, -4, 'start'], [1, 37, 'Li Na', 116.4, 39.9, 5, 4, 'start'],
  [38, 51, 'Imani', -83, 42.3, -4, -5, 'end'], [38, 51, 'Carl and Donut', -81, 24.7, -5, 10, 'end'], [38, 51, 'Elle', 4.4, 50.8, -4, -4, 'end'], [38, 51, 'Prepotente', 9.2, 45.5, 6, 3, 'start'], [38, 51, 'Florin', 8, 7, -5, 9, 'end'], [38, 51, 'Katia', 108.2, 16, 5, 8, 'start'], [38, 51, 'Li Jun, Li Na', 105, 34, 4, -5, 'start'],
  [52, 62, 'Elle', -122.8, 47, 4, -5, 'start'], [52, 53, 'Florin', -78.5, -.2, 6, 4, 'start'], [52, 62, 'Prepotente', -77.5, 25, 6, 1, 'start'], [52, 62, 'Carl, Donut, Imani', -82.4, 23.1, -5, 11, 'end'], [52, 62, 'Katia', -22, 64.1, 5, -4, 'start'], [52, 62, 'Li Na, Lucia Mar', 116.4, 39.9, 30, -5, 'end'], [52, 72, 'the former Daughters', 33, 39, 4, 12, 'start'],
  [63, 72, 'nearly everyone', -82.4, 23.1, -5, 11, 'end'], [62, 72, 'Osvaldo', -48, -14, 6, 4, 'start'], [73, 73, 'Agatha', -120.3, 47.4, 4, -5, 'start'], [73, 73, 'Parvati', 72.9, 19.1, -5, 10, 'end'],
];
const gx = lon => (lon + 180) / 360 * 340, gy = lat => 8 + (84 - lat) / 142 * 170;
const oct = (cx, cy, r) => 'M' + Array.from({ length: 8 }, (_, i) => { const a = (22.5 + 45 * i) * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'z';
const steps = (x, y, n, w, dy) => `<path class="stair" d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * dy}h${w}`).join('')}"/>`;

const PLANS = {
  cap: { w: 340, h: 176, cap: 'From above. The long hall, the dome in the middle and the locked door at the end are from the book. Where the front doors open off the hall is a guess.', svg: () =>
    box(16, 44, 262, 64, 'room') + Array.from({ length: 11 }, (_, i) => `<rect class="glass" x="${26 + i * 23}" y="42" width="11" height="4"/>`).join('') + '<circle class="ringo" cx="147" cy="76" r="27"/><circle class="ringo" cx="147" cy="76" r="7"/>' + box(278, 58, 46, 36, 'room') + '<rect class="down" x="292" y="67" width="18" height="18"/>' + `<rect class="door x" x="274" y="68" width="8" height="16"/><rect class="door" x="132" y="104" width="30" height="7"/>` + steps(122, 120, 5, 50, 7) + '<rect class="door" x="40" y="104" width="14" height="7"/>'
    + txt(147, 34, 'arched windows') + txt(147, 80, 'dome') + txt(301, 50, 'stairwell') + txt(262, 122, CH >= DOWN ? 'gone' : 'locked') + txt(147, 170, 'stone steps to the street') + txt(47, 124, 'safe room') + txt(66, 80, 'marble hall') },
  shr: { w: 340, h: 236, cap: 'From above, with the door at the bottom. Eight walls, one door and seven shrines are from the book, and so is their order. Which way it faces is not said.', svg: () => {
    const N = [['Ogun'], ['Legba'], ['Shango'], ['Oshun'], ['Asojano'], ['Inle'], ['Yemaya']]; let s = `<path class="room" d="${oct(170, 116, 98)}"/>`;
    N.forEach(([n], i) => { const a = (90 + 45 * (i + 1)) * Math.PI / 180, x = 170 + 74 * Math.cos(a), y = 116 + 74 * Math.sin(a), won = CH >= 15 && i === 6, known = CH >= 15 || i === 0 || i === 4;
      s += CH >= 16 && !won ? '' : `<circle class="${won ? 'shrw8' : 'shr8'}" cx="${x}" cy="${y}" r="13"/>`; if (known && !(CH >= 16 && !won)) s += txt(x, y + (i > 1 && i < 5 ? 26 : i === 0 || i === 6 ? -17 : 26), n); });
    return s + (CH >= 16 ? [[140, 96], [200, 96], [170, 146]].map(([x, y]) => `<circle class="pool8" cx="${x}" cy="${y}" r="9"/>`).join('') + txt(170, 122, 'fountains') : '<circle class="gem" cx="170" cy="116" r="6"/>' + txt(170, 136, 'the little sun')) + '<rect class="door" x="154" y="203" width="32" height="7"/>' + txt(170, 228, 'way in'); } },
  van: { w: 340, h: 214, cap: 'Carl\'s one visit, from bottom to top. The order of the rooms is from the book, and their shapes are guesses.', svg: () =>
    box(16, 168, 84, 34, 'hall') + box(16, 98, 200, 62, 'room') + box(16, 14, 308, 58, 'room') + '<rect class="door" x="50" y="160" width="16" height="9"/><rect class="warm" x="120" y="150" width="40" height="10"/>' + steps(184, 74, 5, 24, 5) + '<circle class="port8" cx="292" cy="40" r="15"/>' + box(28, 22, 62, 24, 'f') + box(100, 22, 56, 24, 'f') + (CH >= 56 ? box(166, 22, 56, 24, 'warm') : '')
    + txt(58, 188, 'ram on guard') + txt(76, 124, 'lounge') + txt(140, 144, 'dragon head') + txt(230, 92, 'stairs, a dozen of them', 'start') + txt(59, 37, 'supplies') + txt(128, 37, 'healer') + (CH >= 56 ? txt(194, 37, 'jeweler') : '') + txt(252, 60, 'portal desk', 'end') + txt(292, 68, 'sun temple') },
  des: { w: 340, h: 268, cap: 'The middle floor, redrawn roughly from the diagram printed in the book. The main entrance is at the bottom. Dark rooms are hidden ones.', svg: () =>
    box(112, 84, 132, 126, 'room') + '<path class="warm" d="M108 154H66Q22 158 22 192T66 230H108z"/>' + box(112, 212, 56, 18, 'f') + box(188, 212, 56, 18, 'f') + box(64, 130, 44, 20, 'f') + box(40, 104, 68, 22, 'hall') + box(84, 64, 40, 38, 'hall') + box(76, 18, 44, 42, 'f') + box(38, 18, 32, 18, 'f') + box(38, 38, 32, 18, 'f') + box(38, 58, 32, 18, 'f') + box(20, 12, 14, 76, 'dark') + box(6, 90, 34, 22, 'dark') + box(130, 24, 72, 54, 'hall') + '<path class="dash" d="M130 38H202"/>' + box(206, 54, 18, 26, 'f') + box(226, 54, 18, 26, 'f') + box(246, 22, 9, 58, 'dark') + box(248, 84, 34, 16, 'dark') + box(284, 84, 34, 16, 'dark') + box(248, 102, 70, 16, 'dark') + box(252, 122, 66, 24, 'club8') + box(252, 148, 66, 24, 'club8') + box(248, 176, 58, 20, 'dark') + box(252, 200, 72, 32, 'f') + '<rect class="door" x="170" y="228" width="16" height="8"/>' + (CH >= 32 ? '<circle class="port8" cx="58" cy="194" r="8"/>' : '')
    + '<path class="ringo" d="M206 180V206"/>' + txt(226, 196, 'corner|bar') + txt(178, 142, 'restaurant') + txt(68, CH >= 32 ? 218 : 196, 'casino') + txt(140, 225, 'coats') + txt(216, 225, 'guards') + txt(86, 144, 'stairs') + txt(74, 119, 'guilds') + txt(104, 82, 'badger|bar') + txt(98, 36, 'hired|swords') + txt(54, 30, 'shop') + txt(54, 50, 'shop') + txt(54, 70, 'shop') + txt(22, 126, 'sealed|arena') + txt(166, 58, 'kitchens') + txt(166, 35, 'offices') + txt(215, 71, 'M') + txt(235, 71, 'F') + txt(262, 34, 'stairs between|floors', 'start') + txt(265, 96, 'potions') + txt(301, 96, 'drugs') + txt(283, 114, 'pet fights') + txt(285, 138, 'dancers') + txt(285, 164, 'dancers') + txt(277, 190, 'market') + txt(288, 219, 'bazaar') + txt(178, 254, 'way in') },
  top: { w: 340, h: 196, cap: 'The strip club and what it hides. Everything in it is from the book. How it is arranged is partly a guess.', svg: () =>
    box(14, 16, 212, 160, 'room') + '<path class="club8" d="M70 60H150Q170 60 170 80T150 100H70z"/>' + box(26, 130, 120, 14, 'hall') + box(152, 118, 30, 24, 'f') + [0, 1, 2, 3].map(i => `<rect class="${i === 3 ? 'club8' : 'f'}" x="200" y="${118 - i * 32}" width="26" height="28" rx="2"/>`).join('') + box(226, 26, 42, 16, 'dark') + box(268, 16, 58, 40, 'dark') + '<rect class="door x" x="222" y="28" width="8" height="12"/><rect class="door" x="40" y="172" width="22" height="8"/>'
    + txt(118, 84, 'stage') + txt(86, 141, 'bar') + txt(167, 133, 'DJ') + txt(192, 78, 'cubicles', 'end') + txt(297, 36, 'Guild of|Suffering') + txt(248, 58, 'brick|passage') + txt(51, 166, 'way in') },
  brn: { w: 340, h: 176, cap: 'From above, not to scale. The three corners of the fight are from the book. The far end goes over the cliff first.', svg: () => {
    const q = rnd(616); let t = ''; for (let i = 0; i < 190; i++) t += `<circle class="bird8" cx="${(22 + q() * (CH >= 42 ? 226 : 296)).toFixed(0)}" cy="${(24 + q() * 112).toFixed(0)}" r="1.7"/>`;
    return box(14, 16, 312, 128, 'room') + t + '<path class="warm8" d="M40 34h34M110 34h34M180 34h34M250 34h34"/><path class="dash" d="M20 92H320"/>' + (CH >= 42 ? '<path class="gone8p" d="M256 12L270 40L252 72L272 104L258 148H334V12z"/>' : '') + '<circle class="gt" cx="92" cy="120" r="6"/><circle class="foe8" cx="124" cy="62" r="6"/><circle class="foe8" cx="206" cy="108" r="6"/><rect class="door" x="82" y="140" width="22" height="8"/>'
      + txt(92, 108, 'Donut') + txt(124, 54, CH >= 42 ? 'Tom, up in the rafters' : 'a turkey, up in the rafters') + txt(206, 98, CH >= 42 ? 'Sharp-Elbows' : 'an ogre') + txt(93, 164, 'side door') + txt(266, 30, 'heaters', 'end') + (CH >= 42 ? txt(300, 82, 'the|cliff') : ''); } },
  trl: { w: 340, h: 184, cap: 'From above, with south to the left. What is in each room is from the book, and the exact walls are a guess.', svg: () =>
    box(4, 4, 332, 176, 'grass8') + box(56, 48, 238, 76, 'room') + '<path class="ringo" d="M176 48V124M176 94H294M218 48V94M218 64"/>' + box(72, 70, 44, 26, 'f') + box(60, 60, 8, 44, 'hall') + box(124, 52, 46, 14, 'hall') + box(182, 54, 32, 34, 'f') + box(226, 54, 60, 34, 'f') + '<rect class="door" x="126" y="121" width="16" height="7"/>' + [60, 74, 88, 102].map((y, i) => `<circle class="flow8" cx="42" cy="${y}" r="${i ? 4 : 7}"/>`).join('') + box(12, 126, 34, 26, 'f') + box(70, 148, 38, 18, 'hall') + box(222, 146, 26, 14, 'dark') + '<rect class="field" x="150" y="150" width="14" height="18" rx="2"/>'
    + (CH >= 46 ? '<path class="fire8p" d="M60 122q10 -26 22 0q12 -40 26 0q14 -30 28 0q12 -44 28 0q14 -30 26 0q14 -42 28 0q12 -26 24 0q12 -34 22 0q10 -22 20 0"/>' : '')
    + txt(94, 86, 'his bed') + txt(74, 116, 'television', 'start') + txt(147, 63, 'kitchen') + txt(198, 74, 'Asher') + txt(256, 74, 'bedroom') + txt(236, 112, 'hallway') + txt(134, 140, 'door') + txt(34, 46, 'alliums') + txt(29, 164, 'shed') + txt(89, 161, 'truck') + txt(170, 175, 'vending machine', 'start') + txt(235, 141, 'half a minivan') },
  she: { w: 340, h: 208, cap: 'From above. The rooms are from the book and the walls are a guess.', svg: () =>
    box(20, 16, 212, 146, 'room') + box(232, 16, 92, 146, 'room') + box(110, 162, 60, 34, 'hall') + Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect class="glass" x="${38 + c * 27}" y="${34 + r * 24}" width="17" height="9" rx="2"/>`).join('')).join('') + box(40, 134, 118, 12, 'f') + box(24, 24, 7, 104, 'warm') + box(204, 24, 24, 40, 'hall') + '<rect class="door" x="228" y="92" width="8" height="26"/><rect class="door" x="130" y="158" width="20" height="8"/><rect class="door x" x="130" y="192" width="20" height="8"/>' + (CH >= 51 ? '<circle class="shrw8" cx="96" cy="140" r="6"/>' : '')
    + txt(120, 28, 'cots') + txt(278, 84, 'kitchen') + txt(216, 46, 'wash') + txt(140, 184, 'desk') + txt(CH >= 51 ? 108 : 99, 144, CH >= 51 ? 'Paulie' : 'tables', CH >= 51 ? 'start' : 'middle') + txt(36, 128, 'boxes', 'start') + txt(14, 184, 'message on the|outside wall', 'start') },
  foc: { w: 340, h: 306, cap: 'From the side, with the Y shape at the top left. The floors and stairs are from the book.', svg: () => {
    const T = CH >= 66 ? 74 : 40, fl = y => 270 - (y / 34) * 200; let s = '<path class="room" d="M56 78V56L38 44L45 34L62 45L79 34L86 44L68 56V78z"/>';
    if (CH >= 72) return s + '<path class="rub8" d="M96 284L120 258L148 268L176 246L206 262L236 252L262 284z"/><path class="ringo" d="M60 284H300"/>' + txt(180, 236, 'what is left') + txt(62, 92, 'from above');
    s += box(130, T, 92, 270 - T, 'room') + box(108, 262, 136, 22, 'f') + Array.from({ length: 16 }, (_, i) => { const y = fl(i * 2 + 2); return y > T + 4 ? `<path class="dash" d="M130 ${y.toFixed(0)}H222"/>` : ''; }).join('') + '<path class="stair" d="M176 262V78"/><path class="ringo" d="M60 284H300"/>';
    if (CH < 66) s += box(140, 24, 72, 16, 'f') + '<path class="snk8" d="M168 24q-18 -6 0 -10t12 -10"/>' + txt(216, 14, 'the snake', 'start') + txt(218, 36, 'penthouses', 'start'); else s += `<path class="dem8" d="M264 284V${T + 60}Q262 ${T + 10} 274 ${T - 34}M300 284V${T + 60}Q302 ${T + 10} 286 ${T - 34}M256 ${T - 50}L274 ${T - 34}H286L304 ${T - 50}"/>` + txt(282, T - 56, 'Amayon') + txt(176, T - 8, 'open to the sky');
    if (CH >= 69) s += `<path class="gone8p" d="M196 ${T}L188 120L202 160L190 210L200 262H226V${T}z"/>` + txt(212, 150, 'north|side|gone');
    return s + txt(126, 82, '32nd floor', 'end') + (CH >= 67 ? txt(126, 164, CH >= 70 ? 'Imani and Tran,|buried here' : '', 'end') : '') + txt(126, 254, 'lobby', 'end') + txt(176, 298, 'shops in the open air') + txt(62, 94, 'from above'); } },
  chu: { w: 340, h: 200, cap: 'From the side. The box round the stairwell cannot be opened or moved, but it can be dug under.', svg: () =>
    '<path class="ground8" d="M4 92H336V196H4z"/>' + (CH < 72 ? '<path class="dash" d="M96 92V44H132V22L150 8L168 22V44H244V92"/>' + txt(150, 60, 'the church, coming down') : txt(170, 66, 'open sky')) + '<path class="hole8" d="M60 92L84 156H256L280 92H226V128H114V92z"/>' + box(120, 68, 100, 56, 'room') + '<rect class="down" x="156" y="84" width="28" height="28"/>' + '<path class="mark8" d="M162 130l16 12M178 130l-16 12"/>' + box(26, 62, 34, 30, 'club8') + box(288, 66, 30, 26, 'club8')
    + txt(170, 80, 'stairwell') + txt(170, 172, 'channel dug underneath') + txt(43, 54, 'temple') + txt(303, 58, 'temple') + (CH >= 72 ? '<path class="up8" d="M100 150V30M94 38l6 -10l6 10M240 150V30M234 38l6 -10l6 10"/>' : '') },
  wld: { w: 340, h: 184, get cap() { return CH < 38 ? 'Where the first two weeks put everyone.' : CH < 52 ? 'Where they went to find their keys.' : CH < 63 ? 'After the keys, most people are back where they began.' : CH < SCOUR ? 'Nearly all the guild ends up in one city.' : 'Before it all began: Agatha on her last night outside, and a friend of hers in Mumbai.'; }, svg: () => `<g transform="translate(0 8)"><path class="world8" d="${GEO.world}"/></g>` + ABROAD.filter(a => CH >= a[0] && CH <= a[1]).map(([, , n, lon, lat, dx, dy, an]) => `<circle class="${n.startsWith('Carl') || n.startsWith('nearly') ? 'shrw8' : 'gt'}" cx="${gx(lon).toFixed(1)}" cy="${gy(lat).toFixed(1)}" r="3.6"/>` + txt(gx(lon) + dx, gy(lat) + dy, n, an)).join('') },
};

// Streets, only as texture: grids turned to match each part of the city, cut to its outline
const GRIDS = [[[[-1.45, .66], [-1.0, .74], [-.35, .92], [.05, 1.05], [.34, .8], [.75, .4], [.95, -.1], [.6, -.75], [-.3, -1.15], [-1.5, -.9], [-1.85, -.2]], 12, .085], [[[-1.95, -.15], [-1.62, .62], [-2.05, .92], [-2.9, 1.08], [-3.9, .72], [-4.75, .05], [-4.95, -.55], [-4.6, -.98], [-3.4, -.98], [-2.5, -.95]], 41, .1], [[[-5.55, -.35], [-6.4, -.55], [-7.3, -1.35], [-8.2, -2.5], [-9.0, -3.4], [-9.6, -4.1], [-8.4, -4.7], [-7.1, -3.6], [-6.0, -2.1], [-5.3, -1.2]], 43, .11]];
const STREETS = GRIDS.map(([o, deg, gap]) => { const a = deg * Math.PI / 180, c = o.reduce((m, p) => [m[0] + p[0] / o.length, m[1] + p[1] / o.length], [0, 0]); let d = ''; for (const t of [a, a + Math.PI / 2]) for (let k = -32; k <= 32; k++) { const [ox, oy] = [c[0] - Math.sin(t) * k * gap, c[1] + Math.cos(t) * k * gap]; d += poly([[ox - 3.4 * Math.cos(t), oy - 3.4 * Math.sin(t)], [ox + 3.4 * Math.cos(t), oy + 3.4 * Math.sin(t)]]); } return [poly(o, true), d]; });
const LAND = GEO.cuba.map(pairs), SOUTH = GEO.fl.map(pairs), LIMIT = poly(pairs(GEO.limit), true), NORTH = LAND[0].filter(([x, y]) => x > -36 && x < .3 && y > -12.5 + Math.min(0, x + 24) * .02 && !(x > -.2 && y < 1));
const ROADS = [[[-31, -11.6], [-24, -11.2], [-20, -9.8], [-16.4, -8.4], [-12.6, -5.2], [-9.6, -4.3], CHURCH, ...WEST5.slice(0, 3), [-4.9, -.2], [-4.2, .5], [-3.6, .95], [-2.8, 1.18], [-2.28, 1.05], [-2.0, 1.0], [-1.72, .82], [-1.31, .72], [-.86, .84], [-.35, 1.0], [.05, 1.12]], [[-2.2, .95], [-3.2, .1], [-4.2, -.65], [-5.15, -1.0], [-5.45, -2.2], [-5.5, -3.6], [-5.2, -4.5]], [[.07, 1.1], [.05, .3], [.0, -.4], [-1.6, -1.6], [-3.2, -4.6], [-3.6, -7.5], [-2, -10.5], [-1.5, -13], [1, -18], [4, -22.5], [6, -26], [8.5, -32], [11, -39], [13, -43], [16.5, -48], [19, -50.4], [22.2, -51.05], [25, -51.65], [28.5, -51.85], [33, -51.2], [40, -49.4]], [GUANA, [-31, -17], [-28.6, -13.4], [-27.2, -11.4]], [GUANA, [-24, -17], [-14, -11], [-6, -5.6], [-4.4, -3.4], [-3, -2.3], [-1.6, -1.6]]];
const US1 = [[-81.36, 24.665], [-81.26, 24.668], [-81.18, 24.692], [-81.13, 24.7055], [-81.1165, 24.7084], [-81.101, 24.7116], [-81.088, 24.7152], [-81.0745, 24.7186], [-81.0605, 24.7228], [-81.052, 24.7262], [-81.03, 24.7312], [-80.97, 24.757], [-80.93, 24.774], [-80.86, 24.806], [-80.80, 24.825], [-80.73, 24.858], [-80.64, 24.915], [-80.56, 24.975], [-80.50, 25.04], [-80.44, 25.095], [-80.40, 25.17], [-80.44, 25.30], [-80.4795, 25.45], [-80.42, 25.55], [-80.32, 25.69]].map(p => ll(...p));
const TOMBS = (() => { const q = rnd(4401); let a = '', b = ''; for (let i = 0; i < 430; i++) { const x = (q() - .5) * .76, y = (q() - .5) * .58, w = .006 + q() * .01, h = .006 + q() * .012; if (Math.abs(x - .03) < .022 || Math.abs(y - .02) < .018 || Math.hypot(x - .03, y - .02) < .05) continue; a += rect(CEM[0] + x, CEM[1] + y, w, h); if (i % 5 === 0) b += disc(CEM[0] + x, CEM[1] + y, .006); } return [a, b]; })();
const WEBS = (() => { const n = 13, q = rnd(77), sp = Array.from({ length: n }, (_, i) => i / n * 2 * Math.PI + (q() - .5) * .2), at = (i, r) => { const a = sp[(i + n) % n]; return [WEB[0] + r * Math.cos(a), WEB[1] + .2 + r * .62 * Math.sin(a)]; }; let d = ''; sp.forEach((_, i) => { d += poly([at(i, .16), at(i, 2.7)]); }); for (let r = .28; r < 2.5; r *= 1.27) for (let i = 0; i < n; i++) { const [a, b] = [at(i, r), at(i + 1, r)], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = .84; d += `M${P2(...a)}Q${P2(WEB[0] + (m[0] - WEB[0]) * k, WEB[1] + .2 + (m[1] - WEB[1] - .2) * k)} ${P2(...b)}`; } return d; })();

const MAP = {
  key: 'floor8-ch', max: SCOUR, epilogue: true, U: UU, focus: 1.2, minor: .3, hoodMin: .3, hoodStep: 1.6, cap: 620, min: 1.3, tiny: 1.4, hoodHead: 'Areas', note: 'North is up. Drag, scroll or pinch, and tap anything.', source: 'Paraphrased from The Eye of the Bedlam Bride, book 6. An unofficial fan project.',
  views: [{ id: 'cuba', label: 'Cuba', ch: 1, box: [-101, -80, 101, 44] }, { id: 'city', label: 'Havana', ch: 1, box: [-9.6, -4.6, 1.5, 2.4] }, { id: 'cem', label: 'Cemetery', ch: 10, box: [CEM[0] - .5, CEM[1] - .42, CEM[0] + .5, CEM[1] + .42] }, { id: 'fla', label: 'Florida', ch: 38, box: [96, 160, 222, 276] }, { id: 'iowa', label: 'Iowa', ch: 41, box: [MND[0] - .66, MND[1] - .58, MND[0] + .66, MND[1] + .58] },
    // no button for these: they only frame the chapters that need them
    { id: 'start', label: '', ch: 999, box: [-1.2, -.8, 1.2, 1.2] }, { id: 'south', label: '', ch: 999, box: [-10, -58, 40, -18] }, { id: 'web', label: '', ch: 999, box: [13, -57, 36, -43] }, { id: 'keys', label: '', ch: 999, box: [MND[0] - 1.4, MND[1] - 2.2, HOUSE[0] + 1.6, HOUSE[1] + 2] }, { id: 'west', label: '', ch: 999, box: [-37, -25, 3, 4] }],
  region: CH => CH < 2 ? 'start' : CH < 8 ? 'city' : CH < 10 ? 'cuba' : CH < 20 ? 'cem' : CH < 24 ? 'cuba' : CH < 25 ? 'south' : CH < 27 ? 'web' : CH < 30 ? 'south' : CH < 38 ? 'cuba' : CH < 41 ? 'keys' : CH < 48 ? 'iowa' : CH < 49 ? 'keys' : CH < 52 ? 'fla' : CH < 58 ? 'west' : CH < SCOUR ? 'city' : 'cuba',
  early: () => null,
  me: CH => [[23, 24], [49, 51], [68, 69]].some(([a, b]) => CH >= a && CH <= b) ? 'Carl' : 'Carl & Donut',
  hoodKind: o => ({ cem: CH < 10 ? 'Park' : 'Cemetery', web: 'Territory', iow: 'Moved ground' })[o.id],
  legend: CH => 'The coast and the named places are where they are on the real Earth, drawn to scale in kilometres. Streets are only texture. The dashed line is how far crawlers may go. Zoomed out, only the main places show.' + (CH >= 38 ? ' Florida is in its true place, but on this floor the two areas are not joined.' : '') + (CH >= 41 ? ' The piece of Iowa is laid out from the book\'s directions, and its size is a guess.' : '') + (CH >= 54 ? ' The red along the north coast is the sea of zombies.' : '') + (CH >= 69 ? ' The burning lines are Carl\'s footsteps.' : ''),
  labels: CH => [[-24, -30, 'Cuba', 0, .2], [6, 9.6, 'Straits of Florida', 0, .2], ...(CH >= 4 ? [[1.15, .1, 'Old Havana', 0, 3], [-6.9, -2.9, 'Miramar', 0, 2.4], [-3.35, .42, 'Vedado', 0, 3]] : []), ...(CH >= 8 ? [[53, -66, 'The big bay', 0, .2]] : []), ...(CH >= 38 ? [[150, 246, 'Florida', 0, .2], [150, 188, 'The Keys', 0, .2]] : []), ...(CH >= 41 && CH < 48 ? [[...io(-.02, .045), 'street', 0, 20]] : [])],
  under(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; }, g = CH >= SCOUR ? ' gone8' : '';
    p('shore8' + g, LAND.map(r => poly(r, true)).join('')); p('land8' + g, LAND.map(r => poly(r, true)).join('')); if (CH >= 38) { p('shore8', SOUTH.map(r => poly(r, true)).join('')); p('land8', SOUTH.map(r => poly(r, true)).join('')); }
    p('dim8', poly([[-420, -320], [560, -320], [560, 560], [-420, 560]], true) + LIMIT + (CH >= 38 ? disc(...HOUSE, 99) : '')); p('lim8', LIMIT); if (CH >= 38) p('lim8', disc(...HOUSE, 99));
    STREETS.forEach(([o, d], i) => { s += `<clipPath id="st8${i}"><path d="${o}"/></clipPath><g clip-path="url(#st8${i})"><path class="street8${g}" d="${d}"/></g>`; });
    p('road8' + g, ROADS.map(r => poly(r)).join('')); if (CH >= 38) p('road8', poly(US1));
    s += `<circle class="globe8" cx="${WORLD[0] * UU}" cy="${-WORLD[1] * UU}" r="${7 * UU}"/><path class="globe8" d="M${P2(WORLD[0] - 7, WORLD[1])}h${14 * UU}M${P2(WORLD[0], WORLD[1] - 7)}v${-14 * UU}M${P2(WORLD[0], WORLD[1] - 7)}q${7 * UU} ${-7 * UU} 0 ${-14 * UU}q${-7 * UU} ${7 * UU} 0 ${14 * UU}"/>`;
    if (CH >= 38) p('skirt8', poly(mound(CH, CH >= 48 ? .2 : .13), true));
    return s;
  },
  over(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; }, gone = CH >= SCOUR;
    // the start
    if (CH < DOWN) { p('bld8', rect(0, 0, .1, .208)); p('dome8', disc(0, 0, .024)); } else if (!gone) p('rub8', poly([[-.06, -.11], [.02, -.12], [.07, -.03], [.05, .09], [-.01, .12], [-.07, .05]], true));
    // the cemetery
    if (CH >= 10 && !gone) {
      p('path8', poly([[CEM[0] + .03, CEM[1] + .33], [CEM[0] + .03, CEM[1] - .3]]) + poly([[CEM[0] - .39, CEM[1] + .02], [CEM[0] + .39, CEM[1] + .02]])); p('tomb8', TOMBS[0]); if (CH >= 17) p('shop8', TOMBS[1]);
      const o = Array.from({ length: 8 }, (_, i) => { const a = (22.5 + 45 * i) * Math.PI / 180; return [CHAPEL[0] + .021 * Math.cos(a), CHAPEL[1] + .021 * Math.sin(a)]; }); p('chap8', poly(o, true));
      p('fence8', poly([[GATE[0] - .02, CEM[1] + .32], [CEM[0] - .41, CEM[1] + .32], [CEM[0] - .41, CEM[1] - .32], [CEM[0] + .41, CEM[1] - .32], [CEM[0] + .41, CEM[1] + .32], [GATE[0] + .02, CEM[1] + .32]]));
      if (CH < 15) p('fog8', rect(...CEM, .82, .64));
    }
    if (CH >= 8 && !gone) p('web8', WEBS);
    // the other stairwell and the tower
    if (CH >= 4 && !gone) { if (CH >= 63) p('grass8m', rect(CHURCH[0] + .13, CHURCH[1] + .13, .1, .1)); if (CH < 64) p('bld8', poly([[-.02, -.06], [.02, -.06], [.02, .01], [.045, .01], [.045, .04], [.02, .04], [.02, .06], [-.02, .06], [-.02, .04], [-.045, .04], [-.045, .01], [-.02, .01]].map(([a, b]) => [CHURCH[0] + a, CHURCH[1] + b]), true)); else p('rub8', disc(...CHURCH, .045)); if (CH >= 60) p('bld8', rect(CHURCH[0] + .09, CHURCH[1] + .05, .022, .022) + rect(CHURCH[0] - .08, CHURCH[1] + .04, .02, .02));
      const arm = a => { const [c, n] = [Math.cos(a), Math.sin(a)]; return [[.012, -.009], [.062, -.009], [.062, .009], [.012, .009]].map(([u, v]) => [TOWER[0] + u * c - v * n, TOWER[1] + u * n + v * c]); }; if (CH >= 60) p(CH >= 72 ? 'rub8' : 'bld8', [40, 160, 270].map(d => poly(arm(d * Math.PI / 180), true)).join('') + disc(...TOWER, .014)); }
    // Iowa
    if (CH >= 41 && CH < 48) {
      let t = ''; const u = (c, d) => { t += `<path class="${c}" d="${d}"/>`; }, r = (x, y, w, h) => rect(...io(x, y), w, h);
      u('field8', r(.18, -.24, .62, .42)); u('path8', poly([io(.6, .035), io(.3, .02), io(0, .01), io(-.25, .02), io(-.6, .05)])); u('furrow8', Array.from({ length: 9 }, (_, i) => poly([io(-.1, -.27 - i * .022), io(.5, -.27 - i * .022)])).join(''));
      u('bld8', [[.22, .09], [.13, .1], [.04, .09], [.1, -.045], [.0, -.05]].map(([x, y]) => r(x, y, .024, .02)).join('')); if (CH < 42) u('bld8', r(.3, .1, .03, .024)); else u('rub8', disc(...io(.3, .1), .02));
      u('trail8', [[-.12, .1], [-.28, .1], [-.36, .1], [-.14, -.06], [-.22, -.06], [-.3, -.06], [-.38, -.055], [-.2, .2], [-.28, .2]].map(([x, y]) => r(x, y, .012, .034)).join(''));
      if (CH >= 43) u('yard8', r(-.2, .1, .042, .058)); u(CH < 43 ? 'trail8' : CH < 46 ? 'trail8 him' : 'rub8', r(-.2, .1, .014, .036)); if (CH === 41) { u('barn8', r(.23, -.16, .26, .05)); u('silo8', disc(...io(.4, -.1), .016)); } else u('barn8 out', r(.23, -.16, .26, .05));
      s += `<clipPath id="io8"><path d="${poly(mound(CH), true)}"/></clipPath><g clip-path="url(#io8)">${t}</g>`;
      if (CH >= 44) { const q = rnd(31); p('zom8', Array.from({ length: 26 }, () => disc(...io((q() - .5) * .75, .16 + q() * .22), .005)).join('')); }
    }
    if (CH >= 38) { p('bld8', rect(HOUSE[0], HOUSE[1] + .01, .028, .024)); if (CH >= 48) { const q = rnd(99); p('dead8', Array.from({ length: 60 }, (_, i) => { const t = i / 59, a = ll(-81.0985 + t * .0215, 24.6905 + (t > .7 ? (t - .7) * .035 : 0)); return disc(a[0] + (q() - .5) * .06, a[1] + (q() - .5) * .1, .016); }).join('')); } }
    // the end of the floor
    if (CH >= 54 && !gone) p('tide8', poly(NORTH));
    if (CH >= 61 && !gone) p('sky8', disc(...TOWER, CH < 62 ? .9 : CH < 69 ? 2.2 : CH < 72 ? 9 : 70));
    if (CH >= 69 && !gone) { const d = WALK.map(w => poly(w[1])).join(''); p('burn8 a', d); p('burn8', d); }
    if (gone) p('ring8', disc(0, 0, 118) + disc(0, 0, 150));
    return s;
  },
};
