import Lanyard from './lanyard.jsx';

<div style={{ width: '100%', height: '600px' }}>
  <Lanyard frontImage="/card-front.png" backImage="/card-back.png" strapImage="/band.png"
  imageFit="cover"
  cardColor="#ffffff"
  orientation="portrait"
  finish="glossy"
  cornerRadius={0.3}
  size={0.46}
  anchor="center"
  strapLength={0.55}
  strapColor="#111111"
  strapWidth={0.65}
  metal="silver"
  gravity={1}
  damping={0.5}
  elasticity={0.5}
  breeze={0.5}
  interactive
  intro
/>
</div>

export default Lanyard;